/** @odoo-module **/

// import { patch } from "@web/core/utils/patch";
// import { PosStore } from "@point_of_sale/app/store/pos_store";

// patch(PosStore.prototype, {
//     async _processData(loadedData) {
//         await super._processData(...arguments);
//         console.log("Loaded data in PosStore _processData:", loadedData);

//         this.saleOrderTypes = loadedData["sale.order.type"] || [];

//        console.log("Assigned saleOrderTypes in PosStore:", this.saleOrderTypes);
//     },
// });

/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { PosStore } from "@point_of_sale/app/store/pos_store";
import { Order } from "@point_of_sale/app/store/models";

patch(PosStore.prototype, {
    async _processData(loadedData) {
        await super._processData(...arguments);
        this.saleOrderTypes = loadedData["sale.order.type"] || [];
        console.log("Loaded sale.order.type data:", this.saleOrderTypes);
    },

    get_sale_order_type_record(id) {
        return this.saleOrderTypes.find((type) => type.id === id);
    },

    get_sale_order_type_name(sid) {
        const rec = this.saleOrderTypes?.find((x) => x.id === sid);
        return rec ? rec.name : "";
    },

    get_sale_order_type_record(sid) {
        const rec = this.saleOrderTypes?.find((x) => x.id === sid);
        return rec || null;
    },

    // This assumes you want to hook into the moment a table order is selected.
    set_order_on_table(order) {
        super.set_order_on_table(...arguments);
        const exorder = this.get_order();

        if (this.selected_sale_type_id && exorder) {
            exorder.set_sale_order_type_id(this.selected_sale_type_id);
        }

        if (this.partner_id && exorder) {
            exorder.set_client(this.partner_id);
        }
    },

});

patch(Order.prototype, {
    // Getter
    get_sale_order_type_id() {
        return this.sale_order_type_id || null;
    },

    // Setter
    set_sale_order_type_id(id) {
        this.sale_order_type_id = id;
    },

    // Save in JSON for receipt or backend sync
    export_as_JSON() {
        const json = super.export_as_JSON(...arguments);
        json.sale_order_type_id = this.sale_order_type_id || false;
        return json;
    },

    // Restore from JSON (if reloading order)
    init_from_JSON(json) {
        super.init_from_JSON(...arguments);
        this.sale_order_type_id = json.sale_order_type_id || null;
    },
});





