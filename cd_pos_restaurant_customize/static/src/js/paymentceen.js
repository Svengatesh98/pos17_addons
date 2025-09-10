/** @odoo-module **/


import { PaymentScreen } from "@point_of_sale/app/screens/payment_screen/payment_screen";
import { useState } from "@odoo/owl";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { patch } from "@web/core/utils/patch";
import { ErrorPopup } from "@point_of_sale/app/errors/popups/error_popup";
import { _t } from "@web/core/l10n/translation";   // ✅ import _t correctly


patch(PaymentScreen.prototype, {
    setup() {
        super.setup?.();

        this.pos = usePos();

        // Create state for custom order number input
        this.customInputState = useState({
            orderNumber: "",
        });
    },

    // Handle input change
    onOrderNumberChange(ev) {
        this.customInputState.orderNumber = ev.target.value;
    },
    async validateOrder(isForceValidate) {
        const order = this.pos.get_order();

        // 🔎 Check if order number is required from backend config
        // const isRequired = this.pos.config.is_order_number_required;
         const isRequired = this.pos.selectedOrderTypeNumberIsRequired;
        console.log('the order ==========================',isRequired)

        if (isRequired && !this.customInputState.orderNumber) {
            this.popup.add(ErrorPopup, {
                title:_t("Missing Order Number"),
                body:_t("You must enter an Order Number before validating."),
            });
            return;
        }

        // Avoid re-validating if order already paid/processed
        if (order.finalized) {
            console.warn("⚠️ Order already finalized, skipping duplicate validation.");
            return;
        }

        // Save order number into order object (only once)
        if (!order.get_order_number()) {
            order.set_order_number(this.customInputState.orderNumber);
        }

        // Call original validateOrder
        await super.validateOrder(isForceValidate);

        // Mark order as finalized to prevent duplicates
        order.finalized = true;
    }


    // Override validateOrder
    // async validateOrder(isForceValidate) {
    //     const order = this.pos.get_order();

    //     // 🔎 Check if order number is required from backend config
    //     const isRequired = this.pos.config.is_order_number_required;

    //     if (isRequired && !this.customInputState.orderNumber) {
    //         // Show error if empty
    //         this.popup.add(ErrorPopup, {
    //             title: this.env._t("Missing Order Number"),
    //             body: this.env._t("You must enter an Order Number before validating."),
    //         });
    //         return;
    //     }

    //     // Save order number into order object
    //     order.set_order_number(this.customInputState.orderNumber);

    //     // Call original validateOrder
    //     await super.validateOrder(isForceValidate);
    // },
});


// import { PaymentScreen } from "@point_of_sale/app/screens/payment_screen/payment_screen";
// import { useState } from "@odoo/owl";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { patch } from "@web/core/utils/patch";

// patch(PaymentScreen.prototype, {
//     setup() {
//         super.setup?.();

//         this.pos = usePos();

//         // Create state for custom order number input
//         this.customInputState = useState({
//             orderNumber: "",
//         });
//     },

//     // Optional helper method to bind input changes
//     onOrderNumberChange(ev) {
//         this.customInputState.orderNumber = ev.target.value;
//     },

//     // Extend validateOrder to store input in order model
//     async validateOrder(isForceValidate) {
//         // Store in order object
//         const order = this.pos.get_order();
//         console.log('order', order);
//         this.currentOrder.set_order_number(this.customInputState.orderNumber);


//         // Call original logic
//         await super.validateOrder(isForceValidate);
//     },
// });



// import { patch } from "@web/core/utils/patch";
// import { PaymentScreen } from "@point_of_sale/app/screens/payment_screen/payment_screen";

// patch(PaymentScreen.prototype, {
//     setup() {
//         // super.setup(...arguments);
//         this.orderNumber = '';
//     },

//     onOrderNumberChange(event) {
//         const value = event.target.value;
//         this.orderNumber = value;
//         this.currentOrder.set_order_number(value);
//     },
// });


// import { PaymentScreen } from "@point_of_sale/app/screens/payment_screen/payment_screen";
// import { patch } from "@web/core/utils/patch";

// patch(PaymentScreen.prototype, {
//     setup() {
//         super.setup();
//         this.orderNumber = '';
//     },

//     onOrderNumberChange(event) {
//         const value = event.target.value;
//         this.orderNumber = value;
//         this.currentOrder.set_order_number(value);  // Save to order
//     },
// });

// import { PaymentScreen } from "@point_of_sale/app/screens/payment_screen/payment_screen";
// import { useState } from "@odoo/owl";

// export class CustomPaymentScreen extends PaymentScreen {
//     setup() {
//         super.setup();
//         // use getter directly
//         const currentOrder = this.currentOrder;
//         this.state = useState({
//             pos_custom_code: currentOrder ? currentOrder.pos_custom_code || '' : '',
//         });
//     }

//     async validateOrder(...args) {
//         const currentOrder = this.currentOrder;
//         if (currentOrder) {
//             currentOrder.set('pos_custom_code', this.state.pos_custom_code);
//         }
//         return super.validateOrder(...args);
//     }
// }



