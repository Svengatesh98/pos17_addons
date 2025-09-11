
/** @odoo-module **/



import { CustomerButton } from "@point_of_sale/app/screens/product_screen/control_buttons/customer_button/customer_button";
import { patch } from "@web/core/utils/patch";
import { Component, onMounted } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { ConfirmPopup } from "@point_of_sale/app/utils/confirm_popup/confirm_popup";
import { _t } from "@web/core/l10n/translation";

patch(CustomerButton.prototype, {
   setup() {
        this.pos = usePos();
        this.popup = useService("popup");

        onMounted(async () => {
            const order = this.pos.get_order();
            console.log('this.pos=================>',this.pos)
            if (!order?.get_partner()) {
                await this.popup.add(ConfirmPopup, {
                  title: _t("Please select the Customer"),
                body: _t(
                    "You need to select the customer before payment."
                ),
                });
            }
        });
    }
});


// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
// import { Component, onMounted } from "@odoo/owl";
// import { ConfirmPopup } from "@point_of_sale/app/utils/confirm_popup/confirm_popup";
// import { useService } from "@web/core/utils/hooks";
// import { _t } from "@web/core/l10n/translation";

// export class CustomerButton extends Component {
//     static template = "point_of_sale.CustomerButton";

//     setup() {
//         this.pos = usePos();
//         this.popup = useService("popup");

//         onMounted(async () => {
//             const order = this.pos.get_order();
//             console.log('this.pos=================>',this.pos)
//             if (!order?.get_partner()) {
//                 await this.popup.add(ConfirmPopup, {
//                   title: _t("Please select the Customer"),
//                 body: _t(
//                     "You need to select the customer before payment."
//                 ),
//                 });
//             }
//         });
//     }


//     get partner() {
//         const order = this.pos.get_order();
//         return order ? order.get_partner() : null;
//     }
// }

// ProductScreen.addControlButton({
//     component: CustomerButton,
//     position: ["before", "SetFiscalPositionButton"],
//     condition() {
//         return this.pos.config.module_pos_restaurant;
//     },
// });
