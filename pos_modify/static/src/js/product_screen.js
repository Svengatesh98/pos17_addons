/** @odoo-module */

import { jsonrpc } from "@web/core/network/rpc_service";
import { patch } from "@web/core/utils/patch";
import { CrossProduct } from "./modifier_product_popup";
import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { ErrorBarcodePopup } from "@point_of_sale/app/barcode/error_popup/barcode_error_popup";

// Function to get cross-selling products for a given product
async function getCrossSellingProducts(productId) {
    const result = await jsonrpc('/web/dataset/call_kw/pos.cross.selling/get_cross_selling_products', {
        model: 'pos.cross.selling',
        method: 'get_cross_selling_products',
        args: [[], productId],
        kwargs: {},
    });
    console.log('result ---->>>>>>',result)
    return result;
  }
patch(ProductScreen.prototype, {
      /**
     * @overwrite
     */
       //async _barcodeProductAction(code) {
    //     const product = await this._getProductByBarcode(code);
    //     if (!product) {
    //         return this.popup.add(ErrorBarcodePopup, { code: code.base_code });
    //     }
    //     const result = await getCrossSellingProducts(product.id);
    //     if (result.length >0) {
    //           await this.popup.add(CrossProduct, {
    //                   product: result,
    //           });
    //     }
    //     const options = await product.getAddProductOptions(code);
    //     if (!options) {
    //         return;
    //     }
    //     if (code.type === "price") {
    //         Object.assign(options, {
    //             price: code.value,
    //             extras: {
    //                 price_type: "manual",
    //             },
    //         });
    //     } else if (code.type === "weight" || code.type === "quantity") {
    //         Object.assign(options, {
    //             quantity: code.value,
    //             merge: false,
    //         });
    //     } else if (code.type === "discount") {
    //         Object.assign(options, {
    //             discount: code.value,
    //             merge: false,
    //         });
    //     }
    //     this.currentOrder.add_product(product, options);
    //     this.numberBuffer.reset();
    // }
});


// import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
// import { patch } from "@web/core/utils/patch";
// import { ErrorPopup } from "@point_of_sale/app/errors/popups/error_popup";
// import { _t } from "@web/core/l10n/translation";

// patch(ProductScreen.prototype, {
//     async _clickProduct(event, product) {
//         const order = this.pos.get_order();

//         const { confirmed } = await this.showPopup(ErrorPopup, {
//             title: _t("Missing Modifiers"),
//             body: _t("This product requires modifiers but none were found."),
//         });

//         if (confirmed) {
//             // Add product if user confirms (optional)
//             order.add_product(product);
//         }
//     }
// });

// import { patch } from "@web/core/utils/patch";
// import { ProductsWidget } from "@point_of_sale/app/screens/product_screen/product_list/product_list";

// patch(ProductsWidget.prototype, {
//     setup() {
//         super.setup();
//         this._clickProduct = async (product) => {
//             const { confirmed } = await this.popup.add(ErrorPopup, {
//                 title: _t("Clicked!"),
//                 body: product.display_name,
//             });
//             if (confirmed) {
//                 this.pos.get_order().add_product(product);
//             }
//         };
//     }
// });
// ;


// import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
// import { patch } from "@web/core/utils/patch";
// import { ErrorPopup } from "@point_of_sale/app/errors/popups/error_popup";

// patch(ProductScreen.prototype, {
//     async _clickProduct(event, product) {
//         const order = this.pos.get_order();
//         const group = product.modifier_group_data;

//         // ✅ CASE 1: Has valid modifier group → show custom popup
//         if (group && Array.isArray(group.modifier_line_ids) && group.modifier_line_ids.length > 0) {
//             const { confirmed, payload } = await this.showPopup("ModifierProductPopup", {
//                 modifier_group: group,
//             });

//             if (confirmed && payload.selected_modifiers?.length) {
//                 const mainLine = order.add_product(product);
//                 payload.selected_modifiers.forEach(mod => {
//                     const modProduct = this.pos.db.get_product_by_id(mod.product_id);
//                     if (modProduct) {
//                         order.add_product(modProduct, {
//                             price: mod.price_extra,
//                             extras: { parent_line_id: mainLine?.cid },
//                         });
//                     }
//                 });
//             }
//         }

//         // ❌ CASE 2: Group exists but has no modifier lines
//         else if (group && (!group.modifier_line_ids || group.modifier_line_ids.length === 0)) {
//             this.showPopup(ErrorPopup, {
//                 title: "No Modifiers Found",
//                 body: "This product is linked to a modifier group, but no modifier items were configured. Please contact admin.",
//             });
//         }

//         // ✅ CASE 3: No modifier group → normal add
//         else {
//             order.add_product(product);
//         }
//     }
// });

