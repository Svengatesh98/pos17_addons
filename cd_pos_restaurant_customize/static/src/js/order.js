// /** @odoo-module **/

import { Order } from "@point_of_sale/app/store/models";
import { patch } from "@web/core/utils/patch";

patch(Order.prototype, {

    setup(_defaultObj, options) {
        super.setup(...arguments);
        this.order_number = null;
        this.sale_order_type_id = null;
        this.sale_order_type_name = null;
    },

    set_order_number(orderNumber) {
        this.order_number = orderNumber;
    },

    get_order_number() {
        return this.order_number;
    },

    set_sale_order_type_id(saleOrderTypeId) {
        this.sale_order_type_id = saleOrderTypeId;
    },

    get_sale_order_type_id() {
        return this.sale_order_type_id;
    },

    set_sale_order_type_name(saleOrderTypeName) {
        this.sale_order_type_name = saleOrderTypeName;
    },

    get_sale_order_type_name() {
        return this.sale_order_type_name;
    },

    init_from_JSON(json) {
        super.init_from_JSON(json);
        this.order_number = json.pos_customer_code || "";
        this.sale_order_type_id = json.sale_order_type_id || null;
        this.sale_order_type_name = json.sale_order_type_name || null;
    },

    export_as_JSON() {
        const json = super.export_as_JSON(...arguments);
        json.pos_customer_code = this.order_number || "";
        json.sale_order_type_id = this.sale_order_type_id || null;
        json.sale_order_type_name = this.sale_order_type_name || null;

        console.log("[Export as JSON] Type ID:", json.sale_order_type_id, "Type Name:", json.sale_order_type_name);
        return json;
    },

    export_for_printing() {
        const json = super.export_for_printing(...arguments);
        json.pos_customer_code = this.order_number || "";
        json.sale_order_type_id = this.sale_order_type_id || null;
        json.sale_order_type_name = this.sale_order_type_name || null;

        console.log("[Export for Printing] Type ID:", json.sale_order_type_id, "Type Name:", json.sale_order_type_name);
        return json;
    },
});


// import { Order } from "@point_of_sale/app/store/models";
// import { patch } from "@web/core/utils/patch";

// patch(Order.prototype, {
//     //    setup(_defaultObj, options) {
//     //         super.setup(...arguments);
//     constructor(parent, options) {
//         // Call the “real” parent constructor
//         this._super(...arguments);
//         options = options || {};
//         this.order_number = null;
//         this.sale_order_type_id = false;

//     },
//     set_order_number(orderNumber) {
//         this.order_number = orderNumber;
//     },

//     get_order_number() {
//         return this.order_number;
//     },
//     set_sale_order_type_id(saleOrderTypeId) {
//         this.sale_order_type_id = saleOrderTypeId;
//     },

//     get_sale_order_type_id() {
//         return this.sale_order_type_id;
//     },

//     init_from_JSON(json) {
//         super.init_from_JSON(json);
//         this.order_number = json.pos_customer_code || "";

//     },

//     export_as_JSON() {
//         const json = super.export_as_JSON(...arguments);
//         json.pos_customer_code = this.order_number || "";
       
//         //  json.sale_order_type_id = this.get_sale_order_type_id();

//         const saleOrderType = this.pos.saleOrderTypes.find(t => t.id === json.sale_order_type_id);
//         const saleOrderTypeName = saleOrderType ? saleOrderType.name : null;

//         // ✅ Correct property assignment
//         json.sale_order_type_name = saleOrderTypeName;

//         console.log("Exporting order. sale_order_type_id:", json.sale_order_type_id, "name:", saleOrderTypeName);
//         console.log('json:', json);

//         return json;

//     },



//     export_for_printing() {
//         const json = super.export_for_printing(...arguments);
//         json.pos_customer_code = this.order_number || "";
//         // json.sale_order_type_id = this.get_sale_order_type_id();
//          json.sale_order_type_id = this.get_sale_order_type_id() ?? 1;

//         const saleOrderType = this.pos.saleOrderTypes.find(t => t.id === json.sale_order_type_id);
//         const saleOrderTypeName = saleOrderType ? saleOrderType.name :null;

//         // ✅ Correct property assignment
//         json.sale_order_type_name = saleOrderTypeName;

//         console.log("Exporting order. sale_order_type_id:", json.sale_order_type_id, "name:", saleOrderTypeName);
//         console.log('json:', json);

//         return json;

//     },
// });












