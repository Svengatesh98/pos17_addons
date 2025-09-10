/** @odoo-module **/
/** @odoo-module **/

import { PaymentScreen } from "@point_of_sale/app/screens/payment_screen/payment_screen";
import { patch } from "@web/core/utils/patch";

patch(PaymentScreen.prototype, {
    setup() {
        super.setup();
        this.customInputState = { orderNumber: "" };
    },

    onOrderNumberChange(ev) {
        this.customInputState.orderNumber = ev.target.value;
    },

    async validateOrder(isForceValidate) {
        // check if empty
        if (!this.customInputState.orderNumber || this.customInputState.orderNumber.trim() === "") {
            this.env.services.notification.add(
                "⚠️ Please enter an Order Number before validating.",
                { type: "warning" }
            );
            return; // block validation
        }

        // store order number in order model if needed
        this.currentOrder.set_order_number(this.customInputState.orderNumber);

        // proceed with normal validation
        await super.validateOrder(isForceValidate);
    },
});



// ==========================================================================================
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
// ===========================================================================================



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



