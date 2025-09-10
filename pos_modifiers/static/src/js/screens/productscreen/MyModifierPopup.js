/** @odoo-module **/

/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { usePos } from "@point_of_sale/app/store/pos_hook";

patch(ProductScreen.prototype, {
    setup() {
        super.setup();
        this.pos = usePos();
    },

    async _clickProduct(event) {
        const product = event.detail.product;

        // ✅ 1. Add main product first
        const order = this.pos.get_order();
        const mainLine = order.add_product(product);

        if (!mainLine) return;

        // ✅ 2. Then show popup to select modifiers
        if (product.use_as_modifier || product.modifier_ids?.length) {
            this.showPopup('ModifierTablePopup', {
                product: product,
                parentLine: mainLine,  // Pass parent line to popup
            });
        }
    },
});



/** @odoo-module */
// import { AbstractAwaitablePopup } from "@point_of_sale/app/popup/abstract_awaitable_popup";
// import { useState } from "@odoo/owl";
// import { usePos } from "../pos_hook";
// import { ProductCard } from "@point_of_sale/app/generic_components/product_card/product_card";
// import { floatIsZero } from "@web/core/utils/numbers";

// export class ComboConfiguratorPopup extends AbstractAwaitablePopup {
//     static template = "point_of_sale.ComboConfiguratorPopup";
//     static components = { ProductCard };

//     setup() {
//         super.setup();
//         this.pos = usePos();
//         this.state = useState({
//             combo: Object.fromEntries(this.props.product.combo_ids.map((elem) => [elem, 0])),
//             // configuration: id of combo_line -> ProductConfiguratorPopup payload
//             configuration: {},
//         });
//         // Log important info for debugging
//     console.log("[ComboConfiguratorPopup] Product:", this.props.product);
//     console.log("[ComboConfiguratorPopup] Combo IDs:", this.props.product.combo_ids);
//     console.log("[ComboConfiguratorPopup] Initial combo state:", this.state.combo);
//     }

//     areAllCombosSelected() {
//         return Object.values(this.state.combo).every((x) => Boolean(x));
//     }

//     formattedComboPrice(comboLine) {
//         const combo_price = comboLine.combo_price;
//         if (floatIsZero(combo_price)) {
//             return "";
//         } else {
//             const product = this.pos.db.product_by_id[comboLine.product_id[0]];
//             return this.env.utils.formatCurrency(product.get_display_price({ price: combo_price }));
//         }
//     }

//     /**
//      * @returns {Object}
//      */
//     getPayload() {
//         return Object.values(this.state.combo)
//             .filter((x) => x) // we only keep the non-zero values
//             .map((x) => {
//                 const combo_line = this.pos.db.combo_line_by_id[x];
//                 return {
//                     ...combo_line,
//                     configuration: this.state.configuration[combo_line.id],
//                 };
//             });
//     }

//     async onClickProduct({ product, combo_line }, ev) {
//         if (product.isConfigurable()) {
//             const { confirmed, payload } = await product.openConfigurator({ initQuantity: 1 });
//             if (confirmed) {
//                 this.state.configuration[combo_line.id] = payload;
//             } else {
//                 // Do not select the product if configuration popup is cancelled.
//                 this.state.combo[combo_line.combo_id[0]] = 0;
//             }
//         }
//     }
// }