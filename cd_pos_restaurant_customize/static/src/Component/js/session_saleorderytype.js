/** @odoo-module **/


// import { patch } from "@web/core/utils/patch";
// import { TableWidget } from "@point_of_sale/app/screens/floor/floor_screen/table_widget";

// patch(TableWidget.prototype, {
//     async onClickTable(table) {
//         await super.onClickTable?.(table);

//         const pos = this.env.pos;
//         const selectedTableOrder = pos.get_order();

//         // Set sale_order_type_id after selecting table
//         if (pos.selected_order_type && selectedTableOrder) {
//             selectedTableOrder.set_sale_order_type(pos.selected_order_type);
//             delete pos.selected_order_type; // Clear after setting
//         }
//     },
// });


/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { FloorScreen } from "@pos_restaurant/app/floor_screen/floor_screen";

patch(FloorScreen.prototype, {
    async selectTable(table) {
        await super.selectTable(...arguments);

        const order = this.pos.get_order();

        if (order && this.pos.selectedOrderTypeId) {
            order.set_sale_order_type({
                id: this.pos.selectedOrderTypeId,
                name: this.pos.selectedOrderTypeName,
            });
            console.log("✅ Set sale_order_type from FloorScreen:", order.get_sale_order_type());
        }
    },
});

// import { Order } from "@point_of_sale/app/store/models";
// import { patch } from "@web/core/utils/patch";

// patch(Order.prototype, {
//     setup() {
//         super.setup();
//         this.sale_order_type_id = null;
//     },

//     export_as_JSON() {
//         const json = super.export_as_JSON();
//         json.sale_order_type_id = this.sale_order_type_id?.id || false;
//         return json;
//     },

//     init_from_JSON(json) {
//         super.init_from_JSON(json);
//         this.sale_order_type_id = this.pos.saleOrderTypes.find(t => t.id === json.sale_order_type_id) || null;
//     },
// });
