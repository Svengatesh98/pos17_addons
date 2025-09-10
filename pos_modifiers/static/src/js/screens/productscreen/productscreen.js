/** @odoo-module **/


import { patch } from "@web/core/utils/patch";
import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { useService } from "@web/core/utils/hooks";

patch(ProductScreen.prototype, {
    addModifiersToOrder() {
        const order = this.pos.get_order();
        const orderline = order.get_selected_orderline();

        if (!orderline) {
            return;
        }

        const modifiers = this.selected_modifiers || [];

        modifiers.forEach(modifier => {
            const modifierLine = order.add_product(modifier.product, {
                price: modifier.price,
                quantity: modifier.qty,
            });

            // ✅ Link to parent in memory, not with .id
            modifierLine.modifier_parent_id = orderline;

            // optional metadata
            modifierLine.modifier_name = modifier.desc;

            console.log(
                `Linked modifier ${modifier.desc} → parent ${orderline.uuid}`,
                modifierLine
            );
        });
    },
});



// import { patch } from "@web/core/utils/patch";
// import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
// import { useService } from "@web/core/utils/hooks";

// patch(ProductScreen.prototype, {

// // Inside a method in your custom POS component
// addModifiersToOrder() {
//     // Get the current order object
//     const order = this.pos.get_order();
    
//     // Get the currently selected order line (the parent product line)
//     const orderline = order.get_selected_orderline();

//     // Ensure there's a selected order line (product) before adding modifiers
//     if (!orderline) {
//         return;  // No product selected, return early
//     }

//     // Assuming selected_modifiers contains an array of modifier objects
//     const modifiers = this.selected_modifiers || [];  // Default to empty array if undefined

//     modifiers.forEach(modifier => {
//         // Add a new order line for each modifier (this creates a child line under the product)
//         const modifierLine = order.add_product(modifier.product, {
//             price: modifier.price,
//             quantity: modifier.qty,
//         });

//         // Set the parent_line_id for the modifier (this links the modifier to the parent product line)
//         modifierLine.parent_line_id = orderline.id;  // Linking modifier to the parent order line
//         modifierLine.modifier_name = modifier.desc;  // Optionally store the modifier name

//         console.log(' modifierLine.parent_line_id', modifierLine.parent_line_id )
//     });
// }

// //     setup() {
// //         super.setup();
// //         this.popup = useService("popup");
// //         console.log("[ModifierPopup] ProductScreen patched and popup service ready");
// //     },

// //     async onClickProduct(event) {
// //         const product = event.detail.product;
// //         console.log("[ModifierPopup] Product clicked:", product);

// //         const order = this.pos.get_order();
// //         order.add_product(product);
// //         console.log("[ModifierPopup] Product added to order");

// //         const orderline = order.get_selected_orderline();
// //         console.log("[ModifierPopup] Selected Orderline:", orderline);

// //         const { confirmed, payload } = await this.popup.add("ModifierTablePopup", {
// //             product,
// //         });

// //         console.log("[ModifierPopup] Popup resolved:", confirmed, payload);

// //         if (confirmed && payload?.length) {
// //             console.log("[ModifierPopup] Applying modifiers to orderline...");
// //             orderline.set_modifier_lines(payload);
// //             console.log("[ModifierPopup] Modifiers set:", orderline.modifier_lines);
// //         }
// //     }
// });

