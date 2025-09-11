/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { ActionpadWidget } from "@point_of_sale/app/screens/product_screen/action_pad/action_pad";
import { ConfirmPopup } from "@point_of_sale/app/utils/confirm_popup/confirm_popup";

import { useService } from "@web/core/utils/hooks";
import { _t } from "@web/core/l10n/translation";

patch(ActionpadWidget.prototype, {
    setup() {
        super.setup();
        this.popup = useService("popup");
    },

    async submitOrder() {
        const order = this.currentOrder;

        // 🚨 Check if customer is not selected
        if (!order?.get_partner()) {
            const { confirmed, payload: customer } = await this.popup.add(ConfirmPopup, {
               title: _t("Please select the Customer"),
                body: _t(
                    "You need to select the customer before payment."
                ),
            });
            if (confirmed) {
                order.set_partner(customer);
                // continue normal submit after selecting customer
                return super.submitOrder();
            }
            // stop submit if cancelled
            return;
        }

        // ✅ Customer already set → continue normal flow
        return super.submitOrder();
    },
});
/** @odoo-module **/

// import { patch } from "@web/core/utils/patch";
// import { ActionpadWidget } from "@point_of_sale/app/screens/product_screen/action_pad/action_pad";
//  import { ConfirmPopup } from "@point_of_sale/app/utils/confirm_popup/confirm_popup";
// import { useService } from "@web/core/utils/hooks";
// import { _t } from "@web/core/l10n/translation";

// patch(ActionpadWidget.prototype, {
//     setup() {
//         super.setup();
//         this.popup = useService("popup");
     
//         this.ui = useService("ui");
//     },

//     async clickPayment() {
//        const order = this.currentOrder;

//         // 🚨 If no customer is selected → show popup
//         if (!order?.get_partner()) {
//             const { confirmed, payload: customer } = await this.popup.add(ConfirmPopup, {
//                 title: _t("Please select the Customer"),
//                 body: _t(
//                     "You need to select the customer before payment."
//                 ),
//             });

//             if (confirmed && customer) {
//                 order.set_partner(customer);
//             } else {
//                 // ❌ Cancel if no customer chosen
//                 return;
//             }
//         }

//         // ✅ Continue to PaymentScreen
//         return super.clickPayment();
//     },
// });
