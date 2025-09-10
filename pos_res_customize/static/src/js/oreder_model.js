// /** @odoo-module **/


// import { Order } from "@point_of_sale/app/store/models";

// // Extend Order prototype safely
// Order.prototype.set_order_number = function (orderNumber) {
//     this.order_number = orderNumber;

// };

// Order.prototype.get_order_number = function () {
//     return this.order_number;
// };

// Order.prototype.setSaleType = function (saleType) {
//     this.selectedSaleType = saleType;

//     console.log('this.selectedSaleType',this.selectedSaleType)
// };

// Order.prototype.getSaleType = function () {
//     return this.selectedSaleType;
// };

// // Init from JSON (for reloading order)
// const OrderSuper = Order.prototype.init_from_JSON;
// Order.prototype.init_from_JSON
//  = function (json) {
//     OrderSuper.call(this, json);
//     this.order_number = json.pos_customer_code;
//     this.selectedSaleType = json.selectedSaleType;
// };

// // Export to JSON (for syncing with backend or printing)
// const exportAsJSONSuper = Order.prototype.export_as_JSON;
// Order.prototype.export_as_JSON = function () {
//     const json = exportAsJSONSuper.call(this);
//      json.pos_customer_code = this.order_number || "";

//     json.selectedSaleType = this.selectedSaleType;
//     return json;
// };
// const exportForPrintingSuper = Order.prototype.export_for_printing;
// Order.prototype.export_for_printing = function () {
//     const json = exportForPrintingSuper.call(this);
//     json.pos_customer_code = this.order_number || "";
//     json.selectedSaleType = this.selectedSaleType || null;
//     json.sale_order_type_id = this.selectedSaleType?.id || null;
//     json.sale_order_type_name = this.selectedSaleType?.name || "";
    
//     console.log('json',json)
//     return json;
// };
// ===================================================================================================

/** @odoo-module **/

import { Order } from "@point_of_sale/app/store/models";
import { patch } from "@web/core/utils/patch";

patch(Order.prototype, {
    // -------------------
    // Custom fields
    // -------------------
    set_order_number(orderNumber) {
        this.order_number = orderNumber;
    },

    get_order_number() {
        return this.order_number;
    },

    setSaleType(saleType) {
        // Expect object {id, name}
        this.selectedSaleType = saleType;
        console.log("this.selectedSaleType", this.selectedSaleType);
    },

    getSaleType() {
        return this.selectedSaleType;
    },

    // -------------------
    // JSON handling
    // -------------------
    init_from_JSON(json) {
        super.init_from_JSON(json);
        this.order_number = json.pos_customer_code || "";
        this.selectedSaleType = json.selectedSaleType || null;
    },

    export_as_JSON() {
        const json = super.export_as_JSON();
        json.pos_customer_code = this.order_number || "";
        json.selectedSaleType = this.selectedSaleType
            ? { id: this.selectedSaleType.id, name: this.selectedSaleType.name }
            : null;
            console.log('json',json)
        return json;
    },

    export_for_printing() {
        const json = super.export_for_printing();
        json.pos_customer_code = this.order_number || "";
        json.sale_order_type_id = this.selectedSaleType?.id || null;
        json.sale_order_type_name = this.selectedSaleType?.name || "";
                    console.log('jso===========================n',json)

        return json;
    },
});
// ====================================================================================================================

// // import { Order } from "@point_of_sale/app/store/models";

// // Order.prototype.setSaleType = function (saleType) {
// //     this.selectedSaleType = saleType;
    
// // };
