/** @odoo-module **/
/** @odoo-module **/
// import { FloorScreen } from "@pos_restaurant/app/floor_screen/floor_screen";
// import { patch } from "@web/core/utils/patch";
// import { usePos } from "@point_of_sale/app/store/pos_hook";

// patch(FloorScreen.prototype, {
//     async onSelectTable(table, ev) {
//         const pos = usePos();  // ✅ Correct way to access POS store
//         const selectedTypeId = pos.selectedOrderTypeId;
//         const saleType = pos.get_sale_order_type_record?.(selectedTypeId);

//         const order = pos.get_order();
//         if (order && selectedTypeId) {
//             order.set_sale_order_type_id(selectedTypeId);
//         }

//         if (saleType?.show_select_table_btn) {
//             await super.onSelectTable(table, ev);  // default floor logic
//             pos.showScreen("ProductScreen");       // ✅ Navigate correctly
//         } else {
//             if (order) {
//                 order.table = null;
//                 order.pos.table = null;
//             }
//             pos.showScreen("ProductScreen");       // ✅ Navigate correctly
//         }
//     }
// });

/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { TicketScreen } from "@point_of_sale/app/screens/ticket_screen/ticket_screen";
import { _t } from "@web/core/l10n/translation";

patch(TicketScreen.prototype, {
    getStatus(order) {
        if (order.locked) {
            return order.state === "invoiced" ? _t("Invoiced") : _t("Paid");
        } else {
            const screen = order.get_screen_data?.();  // safe check
            const screenName = screen?.name;
            const statusKey = this._getScreenToStatusMap?.()[screenName];
            const status = this._getOrderStates?.().get(statusKey);

            // Debug log (optional)
            console.log("Screen:", screenName, "Status Key:", statusKey, "Status:", status);

            return status?.text || _t("Ongoing");  // safe return
        }
    },
});

