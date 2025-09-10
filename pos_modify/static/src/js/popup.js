
//** @odoo-module **/
import { PosStore } from "@point_of_sale/app/store/pos_store";
import { jsonrpc } from "@web/core/network/rpc_service";
import { patch } from "@web/core/utils/patch";
import { ProductConfiguratorPopup } from "@point_of_sale/app/store/product_configurator_popup/product_configurator_popup";
import { ConfirmPopup } from "@point_of_sale/app/utils/confirm_popup/confirm_popup";
import { _t } from "@web/core/l10n/translation";
import { CrossProduct } from "./modifier_product_popup";

//Patching PosStore
patch(PosStore.prototype, {

    async addProductToCurrentOrder(product, options = {}) {
        const result = await jsonrpc('/web/dataset/call_kw/pos.modifier/get_cross_selling_products', {
        model: 'pos.modifier',
        method: 'get_cross_selling_products',
        args: [[], product.id],
        kwargs: {},
    }).then(async (result) => {
        if (result.length > 0) {
            await this.popup.add(CrossProduct, {
                product: result,
                mainProduct: product,
            });
        } else {
            return super.addProductToCurrentOrder(...arguments);
        }
    });

            
        
        },


});


// /** @odoo-module */
// import { AbstractAwaitablePopup } from "@point_of_sale/app/popup/abstract_awaitable_popup";
// import { _t } from "@web/core/l10n/translation";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { useRef, onMounted } from "@odoo/owl";
// /**
// * This class represents a custom popup in the Point of Sale.
// * It extends the AbstractAwaitablePopup class.
// */
// export class CrossProduct extends AbstractAwaitablePopup {
//     static template = "pos_pro_cross_selling.CrossProduct";
//     static defaultProps = {
//         closePopup: _t("Cancel"),
//         confirmPopup: _t("Confirm"),
//         title: _t("Cross Selling Products"),
//     };
//     setup() {
//         super.setup();
//     }
//     async confirm() {
//         // Adding  Products into the order line
//         super.confirm();
//         var product = this.props.product
//         for(var i = 0; i < product.length; i++){
//             if (product[i].selected == true){
//                 this.env.services.pos.get_order().add_product(this.env.services.pos.db.product_by_id[product[i].id]);
//             }
//         }
//     }
//     async _onClickOrder(event, product){
//         //Selecting the cross products
//         var id = product.id
//         var product = this.props.product
//         var lines = []
//         for(var i = 0; i < product.length; i++){
//             if (product[i].id == id){
//                 if (product[i].selected == false){
//                     product[i].selected = true;
//                 }
//                 else if (product[i].selected == true){
//                     product[i].selected = false;
//                 }
//                 lines.push(product[i].name)
//             }
//         }
//     }
// }
// import { patch } from "@web/core/utils/patch";
// import { ProductConfiguratorPopup } from "@point_of_sale/app/store/product_configurator_popup/product_configurator_popup";
// import { usePos } from "@point_of_sale/app/store/pos_hook";

// patch(ProductConfiguratorPopup.prototype, {
//     setup() {
//         super.setup();
//         this.pos = usePos();
        
//         // Handle both array and direct ID cases for product_tmpl_id
//         const product = this.props.product;
//         this.productTmplId = Array.isArray(product.product_tmpl_id) 
//             ? product.product_tmpl_id[0] 
//             : product.product_tmpl_id;
        
//         console.log("[ModifierPatch] Product ID:", product.id);
//         console.log("[ModifierPatch] Product Template ID:", this.productTmplId);
//     },

//     getPayload() {
//         const payload = super.getPayload();
        
//         // Get the product template from pos DB
//         const productTmpl = this.pos.db.product_template_by_id[this.productTmplId];
        
//         if (productTmpl?.modifier_ids?.length) {
//             payload.modifier_ids = productTmpl.modifier_ids;
//             console.log("[ModifierPatch] Added modifier_ids to payload:", productTmpl.modifier_ids);
//         } else {
//             console.log("[ModifierPatch] No modifiers found for this product template");
//         }
        
//         return payload;
//     },
// });
// import { patch } from "@web/core/utils/patch";
// import { ProductConfiguratorPopup } from "@point_of_sale/app/store/product_configurator_popup/product_configurator_popup";
// import { usePos } from "@point_of_sale/app/store/pos_hook";

// patch(ProductConfiguratorPopup.prototype, {
//     setup() {
//         super.setup();
//         console.log("🔧 Patched ProductConfiguratorPopup for Modifiers");

//         // Safely extract product_tmpl_id
//         const product = this.props.product;
//         const tmplId = Array.isArray(product.product_tmpl_id)
//             ? product.product_tmpl_id[0]
//             : product.product_tmpl_id;

//         this.tmplId = tmplId;
//         this.product = product;
//         this.pos = usePos();  // ✅ FIXED: get the actual POS store instance

//         console.log("🟢 Product ID:", product.id);
//         console.log("🟢 Product Template ID:", tmplId);
//     },

//  getPayload() {
//     const payload = super.getPayload();
//     const product = this.props.product;

//     const tmplId = Array.isArray(product.product_tmpl_id)
//         ? product.product_tmpl_id[0]
//         : product.product_tmpl_id;

//     console.log("🟢 Product ID:", product.id);
//     console.log("🟢 Product Template ID:", tmplId);

//     if (this.pos?.product_templates_by_id?.[tmplId]) {
//         const tmpl = this.pos.product_templates_by_id[tmplId];
//         if (tmpl?.modifier_ids?.length) {
//             payload.modifier_ids = tmpl.modifier_ids;
//             console.log("✅ Injected modifier_ids into payload:", tmpl.modifier_ids);
//         } else {
//             console.log("ℹ️ No modifiers for this template.");
//         }
//     } else {
//         console.warn("⚠️ POS store or product_templates_by_id lookup failed in getPayload()");
//     }

//     return payload;
// }

// });


// /** @odoo-module **/
// import { patch } from "@web/core/utils/patch";
// import { ProductConfiguratorPopup } from "@point_of_sale/app/store/product_configurator_popup/product_configurator_popup";

// patch(ProductConfiguratorPopup.prototype, {
//     setup() {
//         super.setup();
//         console.log("🔧 Patched ProductConfiguratorPopup for Modifiers");

//         const product = this.props.product;
//         const tmplId = Array.isArray(product.product_tmpl_id)
//             ? product.product_tmpl_id[0]
//             : product.product_tmpl_id;

//         console.log("🟢 Product ID:", product.id);
//         console.log("🟢 Product Name:", product.name);
//         console.log("🟢 Product Template ID:", tmplId);
//     },

//     getPayload() {
//         const payload = super.getPayload();

//         const product = this.props.product;
//         const tmplId = Array.isArray(product.product_tmpl_id)
//             ? product.product_tmpl_id[0]
//             : product.product_tmpl_id;

//             console.log( "Product Template ID:", tmplId);

//         if (product && this.env?.pos?.product_templates_by_id) {
//             const tmpl = this.env.pos.product_templates_by_id[tmplId];
//             if (tmpl?.modifier_ids?.length) {
//                 payload.modifier_ids = tmpl.modifier_ids;
//                 console.log("✅ Injected modifier_ids into payload:", tmpl.modifier_ids);
//             } else {
//                 console.log("ℹ️ No modifiers for this template.");
//             }
//         } else {
//             console.warn("⚠️ 'this.env.pos' or 'product_templates_by_id' is undefined in getPayload()");
//         }

//         return payload;
//     },
// });

// import { patch } from "@web/core/utils/patch";
// import { ProductConfiguratorPopup } from "@point_of_sale/app/store/product_configurator_popup/product_configurator_popup";
// patch(ProductConfiguratorPopup.prototype, {
//     setup() {
//         super.setup();
//         console.log("🔧 Patched ProductConfiguratorPopup for Modifiers");
//         console.log("🟢 Product ID in ProductConfiguratorPopup:", this.props.product.id, this.props.product.name,this.props.product.product_tmpl_id);
//     },

//     getPayload() {
//         const payload = super.getPayload();

//      if (this.props.product && this.env?.pos?.product_templates_by_id) {
//         const tmpl = this.env.pos.product_templates_by_id[this.props.product.product_tmpl_id];
//         if (tmpl?.modifier_ids?.length) {
//             payload.modifier_ids = tmpl.modifier_ids;
//         }
//     } else {
//         console.warn("⚠️ 'this.env.pos' or 'product_templates_by_id' is undefined in getPayload()");
//     }

//         return payload;
//     },
// });
