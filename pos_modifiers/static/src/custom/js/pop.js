/** @odoo-module **/
/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { Orderline } from "@point_of_sale/app/generic_components/orderline/orderline";

console.log("🔧 Patching Orderline to support modifierParent");

patch(Orderline.prototype, {
   
    setup() {
        // Call original setup
        super.setup();
    //  this.props.modifierParent = loadeddata['product.modifiers']
        console.log("🟢 Patched Orderline props:", this.props);
        console.log("🧩 modifierParent:", this.props.modifierParent);
    },
});

// import { Component } from "@odoo/owl";
// import { Orderline } from "@point_of_sale/app/generic_components/orderline/orderline";

// console.log('the file is patched');
// export class Neworderline extends Component {
//     static template = 'pos_modifiers.Neworderline';

//     static Component = {
//         Orderline

//     }

//     static props = {
//         ...Orderline,
//         modifierParent: { type: String, optional: true },


//     };
//     setup() {
//         console.log("Value from prop:", this.props);
//         console.log("Value from prop:", this.props.modifierParent);
//     }
// };


// import { patch } from "@web/core/utils/patch";
// import { useService } from "@web/core/utils/hooks";
// import { ProductPreviewPopup } from './ProductPreviewPopup';
// import { ProductsWidget } from "@point_of_sale/app/screens/product_screen/product_list/product_list";

// patch(ProductsWidget.prototype, {
//     setup() {
//         super.setup();
//         this.popup = useService("popup");
//     },

//     async onClick(ev) {
//         ev.preventDefault();
//         ev.stopPropagation();

//         const { confirmed, payload } = await this.popup.add(ProductPreviewPopup, {
//             product: this.props.product,
//         });

//         if (confirmed && payload.product) {
//             const order = this.env.pos.get_order();
//             order.add_product(payload.product);
//         }
//     },
// });
