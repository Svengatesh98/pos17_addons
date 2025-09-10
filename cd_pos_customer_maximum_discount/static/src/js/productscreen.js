
/** @odoo-module **/

import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { patch } from "@web/core/utils/patch";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { useService } from "@web/core/utils/hooks";
import { _t } from "@web/core/l10n/translation";
import { ConnectionLostError } from "@web/core/network/rpc_service";


patch(ProductScreen.prototype, {
    
    setup() {
        super.setup?.call(this);
        this.pos = usePos();
        this.orm = useService("orm");
    },

    get currentOrder() {
        return this.pos.get_order();
    },

    get partner() {
        const partner = this.currentOrder ? this.currentOrder.get_partner() : null;
        if (partner) {
            // console.log("Partner Name:", partner.name);
            // console.log("Enable max discount:", partner.sh_enable_max_dic);
            // console.log("Max discount value:", partner.sh_maximum_discount);
            // console.log("Discount type:", partner.sh_discount_type);
        } else {
            console.log("No partner set on the current order.");
        }
        return partner;
    },

    async onClickPay() {
        const currentOrder = this.currentOrder;
        console.log("Current Order:", currentOrder);

        // Log discount for each product line
        currentOrder.get_orderlines().forEach((line, index) => {
            const unitPrice = line.get_unit_price();
            const linePrice = line.get_base_price() / line.get_quantity();
            const discountPercent = ((unitPrice - linePrice) / unitPrice) * 100;
            
            // Log the line discount percentage
            console.log(`Line ${index + 1} Discount: ${discountPercent.toFixed(2)}%`);
        });

        // Log the total discount for the order
        const totalAfterDiscount = currentOrder.get_total_with_tax();
        const totalBeforeDiscount = currentOrder.get_total_without_tax() + currentOrder.get_total_discount();
        const totalDiscountPercent = ((totalBeforeDiscount - totalAfterDiscount) * 100) / totalBeforeDiscount;

        console.log(`Total Discount for Order: ${totalDiscountPercent.toFixed(2)}%`);

        // If needed, you can also log the fixed discount amount:
        const totalDiscount = currentOrder.get_total_discount();
        console.log(`Total Fixed Discount for Order: ${totalDiscount.toFixed(2)}`);

        // Continue with your existing payment logic...
        const client = currentOrder.get_client();
        const config = this.pos.config;

        // Check for max discount based on the client configuration...
        // (your existing discount check code)
    }

    // async onClickPay() {
    //     const currentOrder = this.currentOrder;
    //     console.log("Current Order:", order);

    //     // 🔍 Log each product's discount percentage
    //     currentOrder.get_orderlines().forEach((line) => {
    //         const unitPrice = line.get_unit_price();
    //         const linePrice = line.get_base_price() / line.get_quantity();
    //         const discountPercent = ((unitPrice - linePrice) / unitPrice) * 100;
    //         console.log(discountPercent.toFixed(2));
    //     });

    //     const client = currentOrder.get_client();
    //     const config = this.pos.config;

    //     if (config.sh_pos_enable_customer_max_discount && client && client.sh_enable_max_dic) {
    //         const totalAfterDiscount = currentOrder.get_total_with_tax();
    //         const totalBeforeDiscount = currentOrder.get_total_without_tax() + currentOrder.get_total_discount();
    //         const customerMaxDiscount = client.sh_maximum_discount;

    //         if (client.sh_discount_type === "percentage") {
    //             const appliedDiscountPercent = ((totalBeforeDiscount - totalAfterDiscount) * 100) / totalBeforeDiscount;

    //             if (appliedDiscountPercent > customerMaxDiscount) {
    //                 const body = _t(`Sorry, ${appliedDiscountPercent.toFixed(2)}% discount is not allowed. Maximum discount for this customer is ${customerMaxDiscount}%.`);
    //                 this.popup.add('ErrorPopup', {
    //                     title: _t('Exceed Discount Limit!'),
    //                     body,
    //                 });
    //                 return;
    //             }
    //         } else {
    //             const appliedDiscountFixed = currentOrder.get_total_discount();

    //             if (appliedDiscountFixed > customerMaxDiscount) {
    //                 const body = _t(`Sorry, ${appliedDiscountFixed.toFixed(2)} discount is not allowed. Maximum discount for this customer is ${customerMaxDiscount}.`);
    //                 this.popup.add('ErrorPopup', {
    //                     title: _t('Exceed Discount Limit!'),
    //                     body,
    //                 });
    //                 return;
    //             }
    //         }
    //     }

    //     // Proceed to payment
    //     currentOrder.pay();
    // },
});
/** @odoo-module **/

// import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
// import { _t } from "@web/core/l10n/translation";

// export class CustomProductScreen extends ProductScreen {

//     async onClickPay() {
//         const currentOrder = this.currentOrder;
//         console.log("Current Order:", currentOrder);

//         // Log discount for each product line
//         currentOrder.get_orderlines().forEach((line, index) => {
//             const unitPrice = line.get_unit_price();
//             const linePrice = line.get_base_price() / line.get_quantity();
//             const discountPercent = ((unitPrice - linePrice) / unitPrice) * 100;
            
//             // Log the line discount percentage
//             console.log(`Line ${index + 1} Discount: ${discountPercent.toFixed(2)}%`);
//         });

//         // Log the total discount for the order
//         const totalAfterDiscount = currentOrder.get_total_with_tax();
//         const totalBeforeDiscount = currentOrder.get_total_without_tax() + currentOrder.get_total_discount();
//         const totalDiscountPercent = ((totalBeforeDiscount - totalAfterDiscount) * 100) / totalBeforeDiscount;

//         console.log(`Total Discount for Order: ${totalDiscountPercent.toFixed(2)}%`);

//         // If needed, you can also log the fixed discount amount:
//         const totalDiscount = currentOrder.get_total_discount();
//         console.log(`Total Fixed Discount for Order: ${totalDiscount.toFixed(2)}`);

//         // Continue with your existing payment logic...
//         const client = currentOrder.get_client();
//         const config = this.pos.config;

//         // Check for max discount based on the client configuration...
//         // (your existing discount check code)
//     }
// };



// import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
// import { patch } from "@web/core/utils/patch";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { useService } from "@web/core/utils/hooks";
// import { _t } from "@web/core/l10n/translation";
// import { ConnectionLostError } from "@web/core/network/rpc_service";

// patch(ProductScreen.prototype, {
//     setup() {
//         // ✅ Ensure parent setup logic runs to preserve internal state
//         super.setup?.call(this);

//         this.pos = usePos();
//         this.orm = useService("orm");
//     },
//     get currentOrder() {
//         return this.pos.get_order();
//     },
//     // get partner() {
//     //     return this.currentOrder ? this.currentOrder.get_partner() : null;
//     // },
//     get partner() {
//         const partner = this.currentOrder ? this.currentOrder.get_partner() : null;
//         if (partner) {
//             console.log("Partner Name:", partner.name);
//             console.log("Enable max discount:", partner.sh_enable_max_dic);
//             console.log("Max discount value:", partner.sh_maximum_discount);
//             console.log("Discount type:", partner.sh_discount_type);
//         } else {
//             console.log("No partner set on the current order.");
//         }
//         return partner;
//     },
//     const order = this.currentOrder;

//     order.get_orderlines().forEach((line) => {
//         const unitPrice = line.get_unit_price();
//         const linePrice = line.get_base_price() / line.get_quantity();
//         const discountPercent = ((unitPrice - linePrice) / unitPrice) * 100;

//         console.log(discountPercent.toFixed(2));  // 👈 Just print the discount %, no product name
//     });

//     async onClickPay() {
//         const order = this.currentOrder;
//         const client = order.get_client();
//         const config = this.pos.config;

//         if (config.sh_pos_enable_customer_max_discount && client && client.sh_enable_max_dic) {
//             const totalAfterDiscount = order.get_total_with_tax();
//             const totalBeforeDiscount = order.get_total_without_tax() + order.get_total_discount();  // approximates original price
//             const customerMaxDiscount = client.sh_maximum_discount;

//             if (client.sh_discount_type === "percentage") {
//                 const appliedDiscountPercent = ((totalBeforeDiscount - totalAfterDiscount) * 100) / totalBeforeDiscount;

//                 if (appliedDiscountPercent > customerMaxDiscount) {
//                     const body = _t(`Sorry, ${appliedDiscountPercent.toFixed(2)}% discount is not allowed. Maximum discount for this customer is ${customerMaxDiscount}%.`);
//                     this.popup.add('ErrorPopup', {
//                         title: _t('Exceed Discount Limit!'),
//                         body,
//                     });
//                     return;
//                 }
//             } else {
//                 const appliedDiscountFixed = order.get_total_discount();

//                 if (appliedDiscountFixed > customerMaxDiscount) {
//                     const body = _t(`Sorry, ${appliedDiscountFixed.toFixed(2)} discount is not allowed. Maximum discount for this customer is ${customerMaxDiscount}.`);
//                     this.popup.add('ErrorPopup', {
//                         title: _t('Exceed Discount Limit!'),
//                         body,
//                     });
//                     return;
//                 }
//             }
//         }

//         // ✅ Proceed to default pay action
//         order.pay();
//     }


//     // async onClickPay() {
//     //     const order = this.currentOrder;
//     //     if (order.server_id) {
//     //         try {
//     //             const isPaid = await this.orm.call("pos.order", "is_already_paid", [
//     //                 order.server_id,
//     //             ]);
//     //             if (isPaid) {
//     //                 const searchDetails = {
//     //                     fieldName: "RECEIPT_NUMBER",
//     //                     searchTerm: order.uid,
//     //                 };
//     //                 this.pos.showScreen("TicketScreen", {
//     //                     ui: { filter: "SYNCED", searchDetails },
//     //                 });
//     //                 this.notification.add(_t("The order has been already paid."), 3000);
//     //                 this.pos.removeOrder(order, false);
//     //                 this.pos.add_new_order();
//     //                 return;
//     //             }
//     //         } catch (error) {
//     //             if (!(error instanceof ConnectionLostError)) {
//     //                 throw error;
//     //             }
//     //             Promise.reject(error);
//     //         }
//     //     }
//     //     order.pay();
//     // },
// });

// import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
// import { patch } from "@web/core/utils/patch";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { useService } from "@web/core/utils/hooks";
// import { _t } from "@web/core/l10n/translation";
// import { ConnectionLostError } from "@web/core/network/rpc_service";


// patch(ProductScreen.prototype, {
//     setup() {
//         this.pos = usePos();
//         this.orm = useService("orm");
//     },
//     get currentOrder() {
//         return this.pos.get_order();
//     },
//     get partner() {
//         console.log('partner >> ',partner)
//         return this.currentOrder ? this.currentOrder.get_partner() : null;
//     },
//     // async onClickPay() {
//     //     const order = this.currentOrder;
//     //     if (order.server_id) {
//     //         try {
//     //             const isPaid = await this.orm.call("pos.order", "is_already_paid", [
//     //                 order.server_id,
//     //             ]);
//     //             if (isPaid) {
//     //                 const searchDetails = {
//     //                     fieldName: "RECEIPT_NUMBER",
//     //                     searchTerm: order.uid,
//     //                 };
//     //                 this.pos.showScreen("TicketScreen", {
//     //                     ui: { filter: "SYNCED", searchDetails },
//     //                 });
//     //                 this.notification.add(_t("The order has been already paid."), 3000);
//     //                 this.pos.removeOrder(order, false);
//     //                 this.pos.add_new_order();
//     //                 return;
//     //             }
//     //         } catch (error) {
//     //             if (!(error instanceof ConnectionLostError)) {
//     //                 throw error;
//     //             }
//     //             Promise.reject(error);
//     //         }
//     //     }
//     //     order.pay();
//     // },
// });

// import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
// import { patch } from "@web/core/utils/patch";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { useService } from "@web/core/utils/hooks";

// patch(ProductScreen.prototype, {
//     setup() {
//         this.pos = usePos();
//         this.orm = useService("orm");
//     },
//     get currentOrder() {
//         return this.pos.get_order();
//     },
//     get partner() {
//         return this.currentOrder ? this.currentOrder.get_partner() : null;
//     },
//     async onClickPay() {
//         if (this.pos.get_order().server_id) {
//             try {
//                 const isPaid = await this.orm.call("pos.order", "is_already_paid", [
//                     this.pos.get_order().server_id,
//                 ]);
//                 if (isPaid) {
//                     const searchDetails = {
//                         fieldName: "RECEIPT_NUMBER",
//                         searchTerm: this.pos.get_order().uid,
//                     };
//                     this.pos.showScreen("TicketScreen", {
//                         ui: { filter: "SYNCED", searchDetails },
//                     });
//                     this.notification.add(_t("The order has been already paid."), 3000);
//                     this.pos.removeOrder(this.pos.get_order(), false);
//                     this.pos.add_new_order();
//                     return;
//                 }
//             } catch (error) {
//                 if (!(error instanceof ConnectionLostError)) {
//                     throw error;
//                 }
//                 // Reject error in a separate stack to display the offline popup, but continue the flow
//                 Promise.reject(error);
//             }
//         }
//         this.currentOrder.pay();
//     }

// })

