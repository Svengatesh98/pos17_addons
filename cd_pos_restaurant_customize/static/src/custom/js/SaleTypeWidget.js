/** @odoo-module **/

// import { useState,Component} from "@odoo/owl";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { useService } from "@web/core/utils/hooks";
// import { registry } from "@web/core/registry";
// import { AbstractAwaitablePopup } from "@point_of_sale/app/popup/abstract_awaitable_popup";

// class SaleTypeWidget extends AbstractAwaitablePopup {
//     static template = "SaleTypeWidget";
//     static defaultProps = {
//         confirmText: "Confirm",
//         cancelText: "Cancel",
//         title: "Select Sale Type",
//         body: "",
//     };
//     setup() {
//         super.setup();  
//         this.pos = usePos();
//         this.popup = useService("popup");

//         // Filter sale_type list according to pos_session.config_id
//         const currentConfigId = this.pos.pos_session?.config_id?.[0];
//         console.log('currentConfigId',currentConfigId);
//         if (this.pos.sale_type && currentConfigId) {
//             this.sale_type_list = this.pos.sale_type.filter((saleType) => {
//                 if (saleType.pos_config_ids && saleType.pos_config_ids.length > 0) {
//                     // Keep only sale types NOT linked to current config (in your original you inverted logic; verify)
//                     return !saleType.pos_config_ids.includes(currentConfigId);
//                 }
//                 return true;
//             });
//         } else {
//             this.sale_type_list = [];
//         }

//         // Reactive state for selected sale order type ID
//         this.state = useState({
//             sale_order_type_id: this.pos.get_order()?.get_sale_order_type_id() || null,
//         });
//     }

//     selectItem(itemId) {
//         this.pos.selected_sale_type_id = itemId;

//         const order = this.pos.get_order();
//         if (order && !order.finalized) {
//             order.set_sale_order_type_id(itemId);

//             const select_sale_type = this.pos.sale_type.find((x) => x.id === itemId);

//             if (!select_sale_type) {
//                 return;
//             }

//             // Update reactive state
//             this.state.sale_order_type_id = itemId;

//             // Set client based on partner_id linked to sale type or fallback default customer
//             const saletype_partner_id = select_sale_type.partner_id?.[0];
//             const partner = saletype_partner_id ? this.pos.db.get_partner_by_id(saletype_partner_id) : null;

//             if (partner) {
//                 if (
//                     this.pos.config.limit_partners &&
//                     this.pos.config.iface_available_partner_ids.includes(partner.id)
//                 ) {
//                     order.set_client(partner);
//                 } else if (!this.pos.config.limit_partners) {
//                     order.set_client(partner);
//                 } else {
//                     order.set_client(); // fallback clear client
//                 }
//             } else {
//                 const posConfig = this.pos.config;
//                 if (posConfig.sh_enable_default_customer && posConfig.sh_default_customer_id) {
//                     const default_customer = this.pos.db.get_partner_by_id(posConfig.sh_default_customer_id[0]);
//                     order.set_client(default_customer || null);
//                 } else {
//                     order.set_client(null);
//                 }
//             }

//             // Handle table clearing if show_select_table_btn is false
//             if (!select_sale_type.show_select_table_btn) {
//                 this.pos.table = null;
//                 if (order.pos) order.pos.table = null;
//                 if (order) order.table = null;
//                 posbus.trigger("table-set");
//             }
//         } else {
//             this.state.sale_order_type_id = null;
//             this.pos.table = null;
//         }
//         this.confirm();
//     }

//     async confirm() {
//         // If this widget is used in a popup, resolve promise to close it
//         if (this.props.resolve) {
//             this.props.resolve({ confirmed: true, payload: await this.getPayload() });
//         }
//         this.trigger("close-popup");
//     }

//     cancel() {
//         if (this.props.resolve) {
//             this.props.resolve({ confirmed: false, payload: null });
//         }
//         this.trigger("close-popup");
//     }

//     async getPayload() {
//         // Override if needed
//         return null;
//     }
// }

// // SaleTypeWidget.template = "SaleTypeWidget";

// // SaleTypeWidget.defaultProps = {
// //     confirmText: "Return",
// //     cancelText: "Cancel",
// //     title: "Confirm ?",
// //     body: "",
// // };
// // registry.category("pos_popups").add("SaleTypeWidget", SaleTypeWidget);
// // registry.category("components").add("SaleTypeWidget", SaleTypeWidget);

// // registry.Component.add(SaleTypeWidget);

// // registry.category("pos_screens").add("SaleTypeWidget", SaleTypeWidget);

/** @odoo-module **/

// import { useState } from "@odoo/owl";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { useService } from "@web/core/utils/hooks";
// import { PosStore } from "@point_of_sale/app/store/pos_store";
// import { patch } from "@web/core/utils/patch";
// import { AbstractAwaitablePopup } from "@point_of_sale/app/popup/abstract_awaitable_popup";
// patch(PosStore.prototype, {
//     async _processData(loadedData) {
//         await super._processData(...arguments);
//         this.sale_type = loadedData["sale.order.type"] || [];
//         console.log("Loaded sale.order.type data:", this.sale_type);
//     },
// });

// export class SaleTypeWidget extends AbstractAwaitablePopup {
//     static template = "SaleTypeWidget";
//     //  static props = {};
//     static defaultProps = {
//         confirmText: "Confirm",
//         cancelText: "Cancel",
//         title: "Select Sale Type",
//         body: "",
//     };constructor() {
//             super(...arguments);
//             this.sale_type_list = [];
//             // this.state = useState({ selectedId: this.props.list.find((item) => item.isSelected) });
//         }

//     setup() {
//         super.setup();
//         this.pos = usePos();
//         this.popup = useService("popup");

//         // Filter sale_type list according to pos_session.config_id
//         const currentConfigId = this.pos.pos_session?.config_id?.[0];
//         if (this.pos.sale_type && currentConfigId) {
//             this.sale_type_list = this.pos.sale_type.filter((saleType) => {
//                 if (saleType.pos_config_ids && saleType.pos_config_ids.length > 0) {
//                     // Keep only sale types NOT linked to current config
//                     return !saleType.pos_config_ids.includes(currentConfigId);
//                 }
//                 return true;
//             });
//         } else {
//             this.sale_type_list = [];
//         }

//         // Reactive state for selected sale order type ID
//         this.state = useState({
//             sale_order_type_id: this.pos.get_order()?.get_sale_order_type_id() || null,
//         });
//     }

//     selectItem(itemId) {
//         this.pos.selected_sale_type_id = itemId;
//         const order = this.pos.get_order();

//         if (order && !order.finalized) {
//             order.set_sale_order_type_id(itemId);

//             const select_sale_type = this.pos.sale_type.find((x) => x.id === itemId);
//             if (!select_sale_type) {
//                 return;
//             }

//             // this.state.sale_order_type_id = itemId;

//             const saletype_partner_id = select_sale_type.partner_id?.[0];
//             const partner = saletype_partner_id ? this.pos.db.get_partner_by_id(saletype_partner_id) : null;

//             if (partner) {
//                 if (
//                     this.pos.config.limit_partners &&
//                     this.pos.config.iface_available_partner_ids.includes(partner.id)
//                 ) {
//                     order.set_partner(partner);
//                 } else if (!this.pos.config.limit_partners) {
//                     order.set_partner(partner);
//                 } else {
//                    order.set_partner(partner); // clear client fallback
//                 }
//             } else {
//                 const posConfig = this.pos.config;
//                 if (posConfig.sh_enable_default_customer && posConfig.sh_default_customer_id) {
//                     const default_customer = this.pos.db.get_partner_by_id(posConfig.sh_default_customer_id[0]);
//                     order.set_partner(default_customer || null);
//                 } else {
//                     order.set_partner(null);
//                 }
//             }

//             if (!select_sale_type.show_select_table_btn) {
//                 this.pos.table = null;
//                 if (order.pos) order.pos.table = null;
//                 if (order) order.table = null;
//                 // You need to import posbus if you want to trigger events:
//                 // import { PosBus } from "@point_of_sale/app/bus/pos_bus_service";
//                 // PosBus.trigger("table-set");
//             }
//         } else {
//             this.state.sale_order_type_id = null;
//             this.pos.table = null;
//         }
//         this.confirm();
//     }

//     async confirm() {
//         if (this.props.resolve) {
//             this.props.resolve({ confirmed: true, payload: await this.getPayload() });
//         }
//         // this.trigger(close-popup);
//     }

//     cancel() {
//         if (this.props.resolve) {
//             this.props.resolve({ confirmed: false, payload: null });
//         }
//         // this.trigger(close-popup);
//     }

//     async getPayload() {
//         return null;
//     }
// }


/** @odoo-module **/

import { useState } from "@odoo/owl";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { useService } from "@web/core/utils/hooks";
import { PosStore } from "@point_of_sale/app/store/pos_store";
import { patch } from "@web/core/utils/patch";
// import { AbstractAwaitablePopup } from "@point_of_sale/app/popup/abstract_awaitable_popup";
import { ConfirmPopup } from "@point_of_sale/app/utils/confirm_popup/confirm_popup";


// Patch PosStore to load sale order types
patch(PosStore.prototype, {
    async _processData(loadedData) {
        await super._processData(...arguments);
        this.sale_type = loadedData["sale.order.type"] || [];
        console.log("Loaded sale.order.type data:", this.sale_type);
    },
});

// Popup class for selecting Sale Order Type
export class SaleTypeWidget extends ConfirmPopup {
    static template = "SaleTypeWidget";

    static defaultProps = {
        confirmText: "Confirm",
        cancelText: "Cancel",
        title: "Select Sale Type",
        body: "",
    };

    constructor() {
        super(...arguments);
        this.sale_type_list = [];
    }

    setup() {
        super.setup();
        this.pos = usePos();
        this.popup = useService("popup");

        const currentConfigId = this.pos.pos_session?.config_id?.[0];

        // Filter sale types based on current config
        if (this.pos.sale_type && currentConfigId) {
            this.sale_type_list = this.pos.sale_type.filter((saleType) => {
                if (saleType.pos_config_ids?.length > 0) {
                    return saleType.pos_config_ids.includes(currentConfigId);
                }
                return true;
            });
        }

        this.state = useState({
            sale_order_type_id: this.pos.get_order()?.get_sale_order_type_id() || null,
        });
    }

    selectItem(itemId) {
        this.pos.selected_sale_type_id = itemId;
        const order = this.pos.get_order();

        if (order && !order.finalized) {
            order.set_sale_order_type_id(itemId);

            const selectedSaleType = this.pos.sale_type.find((x) => x.id === itemId);
            const saletype_icon_image_url = '/web/image/sale.order.type/' + selectedSaleType.id + '/icon_image';
            const saletype_name = selectedSaleType.name;
            console.log('saletype_name', saletype_name)

            let selected_saletype;
            if (saletype_icon_image_url && selectedSaleType.icon_image) {
                selected_saletype = `
                        <div class="sale-type-image-name">
                            <img src="${saletype_icon_image_url}" alt="${saletype_name} icon" class="sale-type-icon"/>
                            <span class="sale-type-name">${saletype_name}</span>
                        </div>
                    `;
            } else {
                selected_saletype = `
                        <div class="sale-type-image-name">
                            <span class="sale-type-name">${saletype_name}</span>
                        </div>
                    `;
            }
            $('.select_sale_type').html(selected_saletype);
            $('.select_sale_type').closest('.control-button').addClass('highlight');
            // if (!selectedSaleType) return;

            const partnerId = selectedSaleType.partner_id?.[0];
            const partner = partnerId ? this.pos.db.get_partner_by_id(partnerId) : null;

            if (partner) {
                if (
                    this.pos.config.limit_partners &&
                    this.pos.config.iface_available_partner_ids.includes(partner.id)
                ) {
                    order.set_partner(partner);
                } else if (!this.pos.config.limit_partners) {
                    order.set_partner(partner);
                } else {
                    order.set_partner(partner); // fallback
                }
            } else {
                const posConfig = this.pos.config;
                if (posConfig.sh_enable_default_customer && posConfig.sh_default_customer_id) {
                    const default_customer = this.pos.db.get_partner_by_id(posConfig.sh_default_customer_id[0]);
                    order.set_partner(default_customer || null);
                } else {
                    order.set_partner(null);
                }
            }

            if (!selectedSaleType.show_select_table_btn) {
                this.pos.table = null;
                if (order.pos) order.pos.table = null;
                order.table = null;
            }
        } else {
            this.state.sale_order_type_id = null;
            this.pos.table = null;
        }

        this.confirm();
    }

    async confirm() {
        if (this.props.resolve) {
            this.props.resolve({
                confirmed: true,
                payload: await this.getPayload(),
            });
        }
    //     this.trigger('close-popup');  // ✅ Correct for POS popups
     }

    cancel() {
        if (this.props.resolve) {
            this.props.resolve({
                confirmed: false,
                payload: null,
            });
        }
        // this.trigger('close-popup');  // ✅ Correct
    }

    async getPayload() {
        // Your logic to collect data from popup
        return { selected: true };
    }

    // async confirm() {
    //     if (this.props.resolve) {
    //         this.props.resolve({ confirmed: true, payload: await this.getPayload() });
    //     }
    //       this.trigger('close-popup');
    // }

    // cancel() {
    //     if (this.props.resolve) {
    //         this.props.resolve({ confirmed: false, payload: null });
    //     }
    //       this.trigger('close-popup');
    //}

    async getPayload() {
        return null;
    }
}
