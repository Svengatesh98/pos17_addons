/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { PosStore } from "@point_of_sale/app/store/pos_store";
import { Order, Payment } from "@point_of_sale/app/store/models";

patch(PosStore.prototype, {
    async _processData(loadedData) {
        await super._processData(...arguments);
        console.log("Loaded data in PosStore _processData:", loadedData);

        this.restaurantfloor = loadedData["restaurant.floor"] || [];
        console.log("Raw restaurant.floor data:", this.restaurantfloor);

        // Create a lookup dictionary for floors by ID
        this.floors_by_id = {};
        this.restaurantfloor.forEach(floor => {
            floor.tables = [];  // initialize empty tables
            this.floors_by_id[floor.id] = floor;
        });

        console.log("Floors by ID:", this.floors_by_id);

        // Sort floors by their 'sequence' field
        this.restaurantfloor = this.restaurantfloor.sort((a, b) => a.sequence - b.sequence);

        // Enable floorplan UI if any floor exists
        this.config.iface_floorplan = !!this.restaurantfloor.length;

        console.log("Final sorted restaurant floors:", this.restaurantfloor);
        console.log("iface_floorplan enabled:", this.config.iface_floorplan);

        this.restaurantTables = loadedData["restaurant.table"] || [];
        this.tables_by_id = {};

        this.restaurantTables.forEach(table => {
            this.tables_by_id[table.id] = table;

            const floorId = table.floor_id?.[0];
            const floor = this.floors_by_id[floorId];

            console.log("📦 Table Loaded:", table);
            console.log("🔗 Floor ID from table:", floorId);
            console.log("🗺️ Matched Floor Object:", floor);

            if (floor) {
                floor.tables.push(table);
                table.floor = floor;
                console.log(`✅ Added table "${table.name}" to floor "${floor.name}"`);
            } else {
                console.warn(`⚠️ No floor found for table ID ${table.id} with floor_id ${floorId}`);
            }
        });

        console.log("Updated floors with tables:", this.restaurantfloor);
    },
});



patch(Order.prototype, {
    initialize() {
        super.initialize(...arguments);

        if (!this.table && !this.env.isLoadingFromJson) {
            this.table = this.pos.table;
            console.log("Assigned table from POS:", this.table);
        }

        this.customer_count = this.customer_count || 1;
        console.log("Customer count set to:", this.customer_count);

        this.save_to_db();
        console.log("Order saved to DB");
    },
    export_as_JSON() {
        const json = super.export_as_JSON(...arguments);
        json.table = this.table ? this.table.name : undefined;
        json.table_id = this.table ? this.table.id : false;
        json.floor = this.table ? this.table.floor.name : false;
        json.floor_id = this.table ? this.table.floor.id : false;
        json.customer_count = this.customer_count;

        return json;
    },


    init_from_JSON(json) {
        super.init_from_JSON(...arguments);
        this.table = this.pos.tables_by_id[json.table_id];
        this.floor = this.table ? this.pos.floors_by_id[json.floor_id] : undefined;
        this.customer_count = json.customer_count || 1;
        // Overwrite to show it in local time since is saved in UTC
        if (this.pos.config.is_table_management)
            this.validation_date = moment.utc(json.creation_date).local().toDate();
    },
    export_for_printing() {
        const json = super.export_for_printing(...arguments);
        json.table = this.table ? this.table.name : undefined;
        json.floor = this.table ? this.table.floor.name : undefined;
        json.customer_count = this.get_customer_count();
        console.log("export_for_printing:", json)
        return json;
    },

    get_customer_count() {
        return this.customer_count || 0;
    },

    set_customer_count(count) {
        this.customer_count = Math.max(count, 0);
        this.trigger('change', { field: 'customer_count' });  // Optional: pass field name for reactivity
        console.log("Customer count updated:", this.customer_count);
    },
});


patch(PosStore.prototype, {
    async afterLoadServerData() {
        const res = await super.afterLoadServerData(...arguments);
        if (this.config.iface_floorplan) {
            this.table = null;
            console.log("POS Table reset because iface_floorplan is enabled");
        }
        return res;
    },
    transferOrderToDifferentTable() {
        // Store the current order to be transferred
        this.orderToTransferToDifferentTable = this.get_order();

        // Remove current table association from the order
        this.set_table(null);

        // Navigate to FloorScreen
        this.posbus.trigger('navigate-to-screen', { name: 'FloorScreen' });

        console.log("🔄 Order transfer initiated. Navigating to FloorScreen.");
    },


    async removeFromServerAndSetSyncState(idsToRemove) {
        this.syncStatus = {
            state: 'connecting',
            count: idsToRemove.length,
        };
        this._notifySyncStatus();

        try {
            await this._removeFromServer(idsToRemove);
            this.syncStatus = { state: 'connected' };
            this._notifySyncStatus();
        } catch (error) {
            this.syncStatus = { state: 'error' };
            this._notifySyncStatus();
            throw error;
        }
    },

    _notifySyncStatus() {
        // Trigger reactive update to components listening to syncStatus
        this.posbus.trigger('sync-status-updated', this.syncStatus);
    },

    async getDraftOrdersFromServer(tableId, options = {}) {
        const timeout = typeof options.timeout === 'number' ? options.timeout : 7500;

        try {
            const result = await this.rpc({
                model: 'pos.order',
                method: 'get_table_draft_orders',
                args: [tableId],
                kwargs: { context: this.session.user_context },
            }, {
                timeout,
                shadow: false,
            });

            return result;  // usually an array of draft order data
        } catch (error) {
            console.error(`❌ Failed to fetch draft orders for table ${tableId}:`, error);
            throw error;
        }
    },

    transferOrderToTable(newTable) {
        const order = this.order_to_transfer_to_different_table;
        if (order && newTable) {
            order.table = newTable;
            order.save_to_db();
            console.log(`✅ Transferred order ${order.uid} to table "${newTable.name}"`);
        } else {
            console.warn("⚠️ No order or new table provided for transfer.");
        }
    },
    cleanTableTransfer(table) {
        if (this.order_to_transfer_to_different_table && table) {
            this.order_to_transfer_to_different_table = null;
            this.set_table(table);
            console.log(`✅ Table transfer complete. Focus set to table: ${table.name}`);
        }
    },

    async sync_from_server(table, table_orders, order_ids) {
        try {
            const ids_to_remove = this.db.get_ids_to_remove_from_server();
            const orders_to_sync = this.db.get_unpaid_orders_to_sync(order_ids);

            if (orders_to_sync.length) {
                this.set_synch('connecting', orders_to_sync.length);

                const server_ids = await this._save_to_server(orders_to_sync, { draft: true });

                server_ids.forEach(server_id => this.update_table_order(server_id, table_orders));

                if (ids_to_remove.length) {
                    await this.remove_from_server_and_set_sync_state(ids_to_remove);
                } else {
                    this.set_synch('connected');
                }
            } else if (ids_to_remove.length) {
                await this.remove_from_server_and_set_sync_state(ids_to_remove);
            }
        } catch (error) {
            this.set_synch('error');
            console.error('Sync error:', error);
        } finally {
            this.clean_table_transfer(table);
        }
    },

    update_table_order(server_id, table_orders) {
        const order = table_orders.find(o => o.name === server_id.pos_reference);
        if (order) {
            order.server_id = server_id.id;
            order.save_to_db();
        }
        return order;
    },
    /**
         * @param {models.Order} order order to set
         */
    async set_order_on_table(order) {
        let orders = this.pos.get_order_list();
        order = order ? orders.find((o) => o.uid === order.uid) : null;
        if (orders.length) {
            order = order ? orders.find((o) => o.uid === order.uid) : null;
            if (order) {
                this.set_order(order);
            } else {
                // do not mindlessly set the first order in the list.
                orders = orders.filter(order => !order.finalized);
                if (orders.length) {
                    this.set_order(orders[0]);
                } else {
                    this.add_new_order();
                }
            }
        } else {
            this.add_new_order();  // or create a new order with the current table
        }

    },


    async sync_to_server(table, order) {
        try {
            const ids_to_remove = this.db.get_ids_to_remove_from_server();

            this.set_synch('connecting', 1);

            const server_orders = await this._get_from_server(table.id);
            const orders = this.get_order_list();
            this._replace_orders(orders, server_orders);

            if (!ids_to_remove.length) {
                this.set_synch('connected');
            } else {
                await this.remove_from_server_and_set_sync_state(ids_to_remove);
            }
        } catch (error) {
            this.set_synch('error');
        } finally {
            this.set_order_on_table(order);
        }
    },
    async _replace_orders(orders_to_replace, new_orders) {
        for (const order of orders_to_replace) {
            if (order.server_id && !order.finalized) {
                this.get("orders").remove(order);
                await order.destroy();
            }
        }
        for (const server_order of new_orders) {
            const new_order = new models.Order({}, { pos: this, json: server_order });
            this.get("orders").add(new_order);
            await new_order.save_to_db();
        }
    },
    async replace_table_orders_from_server(table) {
        try {
            const server_orders = await this._get_from_server(table.id);
            const orders = this.get_table_orders(table);
            await this._replace_orders(orders, server_orders);
        } catch (error) {
            // You can handle or rethrow the error
            console.error('Failed to replace table orders from server:', error);
            throw error;  // rethrow if you want upstream handling
        }
    },

    get_order_with_uid() {
        return this.get_order_list().map(o => o.uid);
    },
    async set_table(table, order) {
        if (!table) {
            await this.sync_from_server(table, this.get_order_list(), this.get_order_with_uid());
            this.set_order(null);
            this.table = null;
        } else if (this.order_to_transfer_to_different_table) {
            const order_ids = this.get_order_with_uid();

            this.transfer_order_to_table(table);
            this.push_order_for_transfer(order_ids, this.get_order_list());

            await this.sync_from_server(table, this.get_order_list(), order_ids);
            this.set_order(null);
        } else {
            this.table = table;
            await this.sync_to_server(table, order);
        }
        posbus.trigger('table-set');
    },

    // if we have tables, we do not load a default order, as the default order will be
    // set when the user selects a table.
    set_start_order() {
        if (!this.config.iface_floorplan) {
            super.set_start_order(...arguments);
        }
    },
    // we need to prevent the creation of orders when there is no
    // table selected.
    add_new_order(options = {}) {
        const is_not_dinein = options.is_not_dinein || false;
        if (this.config.iface_floorplan && is_not_dinein) {
            if (this.table) {
                return super.add_new_order(...arguments);
            } else {
                this.gui.showPopup('ConfirmPopup', {
                    title: 'Unable to create order',
                    body: 'Orders cannot be created when there is no active table in restaurant mode',
                });
                return undefined;
            }
        } else {
            return super.add_new_order(...arguments);
        }
    },

    // get the list of unpaid orders (associated to the current table)
    get_order_list() {
        const orders = super.get_order_list();
        if (!(this.config?.iface_floorplan)) {
            return orders;
        }
        if (!this.table) {
            return [];
        }
        // Return orders linked to current table (reference equality)
        return orders.filter(order => order.table === this.table);
    },


    // get the list of orders associated to a table. FIXME: should be O(1)
    get_table_orders(table) {
        const orders = super.get_order_list();
        return orders.filter(order => order.table === table);
    },
    // get customer count at table
    get_customer_count(table) {
        const orders = this.get_table_orders(table).filter(order => !order.finalized);
        return orders.reduce((count, order) => count + order.get_customer_count(), 0);
    },


    // When we validate an order we go back to the floor plan.
    // When we cancel an order and there is multiple orders
    // on the table, stay on the table.
    // on_removed_order(removed_order, index, reason) {
    //     if (this.config.iface_floorplan) {
    //         const order_list = this.get_order_list();
    //         if (reason === 'abandon') {
    //             this.db.set_order_to_remove_from_server(removed_order);
    //         }
    //         if ((reason === 'abandon' || removed_order.temporary) && order_list.length > 0) {
    //             this.set_order(order_list[index] ?? order_list[order_list.length - 1], { silent: true });
    //         } else if (order_list.length === 0) {
    //             this.table ? this.set_order(null) : this.set_table(null);
    //         }
    //     } else {
    //         _super_posmodel.on_removed_order.apply(this, arguments);
    //     }
    // },

    on_removed_order(removed_order, index, reason) {
        if (this.config.iface_floorplan) {
            const order_list = this.get_order_list();
            if (reason === 'abandon') {
                this.db.set_order_to_remove_from_server(removed_order);
            }
            if ((reason === 'abandon' || removed_order.temporary) && order_list.length > 0) {
                this.set_order(order_list[index] ?? order_list[order_list.length - 1], { silent: true });
            } else if (order_list.length === 0) {
                if (this.table) {
                    this.set_order(null);
                } else {
                    this.set_table(null);
                }
            }
        } else {
            // Call original method
            this._super(...arguments);
        }
    },




});


patch(Payment.prototype, {
    canBeAdjusted() {
        if (this.payment_method?.payment_terminal) {
            return this.payment_method.payment_terminal.canBeAdjusted(this.cid);
        }
        return !this.payment_method?.is_cash_count;
    },
});






