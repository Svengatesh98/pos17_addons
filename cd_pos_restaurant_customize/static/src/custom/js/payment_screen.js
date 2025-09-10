/** @odoo-module **/

import { ErrorPopup } from "@point_of_sale/app/errors/popups/error_popup";
import { PaymentScreen } from "@point_of_sale/app/screens/payment_screen/payment_screen";
import { patch } from "@web/core/utils/patch";
import { _t } from "@web/core/l10n/translation";
import { usePos } from "@point_of_sale/app/store/pos_hook";
console.log('the file is patched');
patch(PaymentScreen.prototype, {
    setup() {
        super.setup();
        this.pos = usePos();
    },
    async validateOrder(isForceValidate) {
        var pos_customer_code = $("#pos_customer_code").val();
        const saletype_id = this.pos.get_order().get_sale_order_type_id();
        console.log("saletype_id", saletype_id)
        const order = this.env.pos.get_order();
        if (order.get_sale_order_type_record(saletype_id).is_order_number_required) {
            if (pos_customer_code.length) {
                order.set_pos_customer_code(pos_customer_code);
                return super.validateOrder();
            } else {
                await this.add(ErrorPopup, {
                    title: _t('Warning'),
                    body: _t('Order Number is required. Please enter the Order Number.'),
                });
                return false
            }
        } else {
            order.set_pos_customer_code(pos_customer_code);
            return super.validateOrder(isForceValidate);
        }
    }

});