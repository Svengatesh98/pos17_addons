/** @odoo-module **/


import { patch } from "@web/core/utils/patch";
import { Orderline } from "@point_of_sale/app/store/models";
import { ErrorPopup } from "@point_of_sale/app/errors/popups/error_popup";

patch(Orderline.prototype, {
    async set_discount(discount) {
        const client = this.order.get_partner();
        this.discount = parseFloat(discount) || 0;

        const orderlines = this.order.get_orderlines();
        orderlines.forEach((line, index) => {
            console.log(`line${index + 1} qty: ${line.quantity}, discount: ${line.discount}%`);
        });

        // Calculate total discount based on type
        let totalDiscount = 0;
        orderlines.forEach((line) => {
            if (client?.sh_discount_type === "percentage" || client?.sh_discount_type === "fixed") {
                totalDiscount += line.discount;
            }
        });

        if (client) {
            console.log(`Total Discount type ${client.sh_discount_type}% Sum: ${totalDiscount}%`);

            if (client.sh_enable_max_dic) {
                const maxDiscount = parseFloat(client.sh_maximum_discount);
                console.log('maxDiscount', maxDiscount);

                if (client.sh_discount_type === "percentage" && totalDiscount > maxDiscount) {
                    this.discount = 0;
                    await this.order.pos.popup.add(ErrorPopup, {
                        title: "Exceed Total Discount Limit!",
                        body: `The total discount across all order lines cannot exceed ${maxDiscount}%.`,
                    });
                    return;
                }

                if (client.sh_discount_type === "fixed" && totalDiscount > maxDiscount) {
                    this.discount = 0;
                    await this.order.pos.popup.add(ErrorPopup, {
                        title: "Exceed Total Discount Limit!",
                        body: `The total fixed discount across all order lines cannot exceed ${maxDiscount}.`,
                    });
                    return;
                }
            }
        }

        // Apply the discount
        await super.set_discount(discount);
    },
});


// import { patch } from "@web/core/utils/patch";
// import { Orderline } from "@point_of_sale/app/store/models";
// import { ErrorPopup } from "@point_of_sale/app/errors/popups/error_popup";

// patch(Orderline.prototype, {
//     async set_discount(discount) {
//         const client = this.order.get_partner();
//         this.discount = parseFloat(discount) || 0;
//         const orderlines = this.order.get_orderlines();
//         orderlines.forEach((line, index) => {
//             console.log(
//                 `line${index + 1} qty: ${line.quantity}, discount: ${line.discount}%`
//             );
//         });

      

//         // Calculate total discount based on type
//         let totalDiscount = 0;
//         orderlines.forEach((line) => {
//             if (client && client.sh_discount_type === "percentage") {
//                 // For fixed amount, sum the discount amounts
//                 totalDiscount += line.discount;
//             } else {
//                 // For percentage, sum the discount percentages
//                 totalDiscount += line.discount;
//             }
//         });
//         console.log(`Total Discount type ${client.sh_discount_type}% Sum: ${totalDiscount}%`);
      
//         if ( client && client.sh_enable_max_dic) {
//             const maxDiscount = parseFloat(client.sh_maximum_discount);
//             console.log('maxDiscount',maxDiscount)

//             if (client.sh_discount_type === "percentage") {
//                 if (totalDiscount > maxDiscount) {
//                     this.discount = 0;
//                     await this.order.pos.popup.add(ErrorPopup, {
//                         title: "Exceed Total Discount Limit!",
//                         body: `The total discount across all order lines cannot exceed ${maxDiscount}%.`,
//                     });
//                     return;
//                 }
//             } else if (client.sh_discount_type === "fixed") {
//                 if (totalDiscount > maxDiscount) {
//                     this.discount = 0;
//                     await this.order.pos.popup.add(ErrorPopup, {
//                         title: "Exceed Total Discount Limit!",
//                         body: `The total fixed discount across all order lines cannot exceed ${maxDiscount}%.`,
//                     });
//                     return;
//                 }
//             }
//         }

//         // Apply the discount
//         await super.set_discount(discount);
//     },
// });