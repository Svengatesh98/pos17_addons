/** @odoo-module **/



 import { Order, Orderline } from "@point_of_sale/app/store/models";
import { patch } from "@web/core/utils/patch";
import { PosStore } from "@point_of_sale/app/store/pos_store";
//  import { Order } from "@point_of_sale/app/store/models";

patch(PosStore.prototype, {
    async _processData(loadedData) {
        await super._processData(...arguments);

        const config = loadedData['pos.config'] || [];
        this.modifierAlwaysSeparate = config.modifier_product_always_separate_order_line || false;
        console.log('[PizzaModifiers] modifierAlwaysSeparate:', this.modifierAlwaysSeparate);

        const attribute = loadedData['product.attribute'];
        console.log('[PizzaModifiers attribute] modifierAlwaysSeparate:', attribute);

        const attvalue = loadedData["product.template.attribute.value"];
        console.log('[PizzaModifiers attvalue] modifierAlwaysSeparate:', attvalue);

        const attline = loadedData["product.template.attribute.line"];
        console.log('[PizzaModifiers attline =========>] modifierAlwaysSeparate:', attline);

        const productdata = loadedData['product.product'] || [];
        console.log('[PizzaModifiers productdata] modifierAlwaysSeparate:', productdata);
        // Product Templates
        const producttemplatedata = loadedData["product.template"] || [];
        console.log("[producttemplatedata] product.template:", producttemplatedata);

        const productmodifiersdata = loadedData["product.modifiers"];
        console.log('[productmodifiersdata productmodifiersdata] modifierAlwaysSeparate:', productmodifiersdata);

        this.modifiers_by_id = {};
        for (const modifier of productmodifiersdata || []) {
            this.modifiers_by_id[modifier.id] = modifier;
        }
    }
});
// ----------------------------
// Patch Order to handle modifiers
// ----------------------------
// patch(Order.prototype, {

//     async add_product(product, options = {}) {
//         if (this.pos.config.module_pos_restaurant && product?.is_modifier) {
//             options = { ...options, merge: false };
//             //console.log('[Modifier] Detected modifier product, forcing merge: false');
//         }

//         const result = await super.add_product(product, options);
//         //console.log('[add_product] Product added:', product?.display_name, 'Options:', options);
//         return result;
//     },
 


// });
// /** @odoo-module **/

// import { patch } from "@web/core/utils/patch";


// patch(Order.prototype, {
//     async add_product(product, options = {}) {
//         // Handle modifier logic
//         if (this.pos.config.module_pos_restaurant && product?.is_modifier) {
//             options = { ...options, merge: false };

//             // Find the last added non-modifier line to be the parent
//             const orderlines = this.get_orderlines().filter(
//                 (line) => !line.get_product().is_modifier
//             );
//             const parentLine = orderlines[orderlines.length - 1];

//             if (parentLine) {
//                 options.extras = {
//                     ...(options.extras || {}),
//                     parent_line_id: parentLine.id,
//                 };
//                 //console.log(
//                 //     "[Modifier] Setting parent_line_id to",
//                 //     parentLine.id
//                 // );
//             }
//         }

//         const result = await super.add_product(product, options);
//         //console.log("[add_product] Product added:", product?.display_name, "Options:", options);
//         return result;
//     },
// });



// patch(Orderline.prototype, {
//     setup() {
//         super.setup(...arguments);
//         this.parent_line_id = this.parent_id || false;
//         this.portion = this.portion || false;
//         //console.log("[PizzaModifiers] Orderline setup: parent_line_id =", this.parent_line_id, ", portion =", this.portion);
//     },

//     set_parent_line_id(line_id) {
//         this.parent_line_id = line_id;
//         this.trigger("change", this);
//         //console.log("[PizzaModifiers] Set parent_line_id:", line_id);
//     },

//     get_parent_line_id() {
//         return this.parent_line_id;
//     },

//     set_portion(portion) {
//         this.portion = portion;
//         this.trigger("change", this);
//     },

//     get_portion() {
//         return this.portion;
//     },

//     clone() {
//         const line = super.clone();
//         line.parent_line_id = this.parent_line_id;
//         line.portion = this.portion;
//         return line;
//     },

//     export_as_JSON() {
//         const json = super.export_as_JSON();
//         json.parent_line_id = this.parent_line_id;
//         json.portion = this.portion;
//         //console.log("[PizzaModifiers] Export orderline JSON:", json);
//         return json;
//     },

//     init_from_JSON(json) {
//         super.init_from_JSON(json);
//         this.parent_line_id = json.parent_line_id || false;
//         this.portion = json.portion || false;
//         //console.log("[PizzaModifiers] Init orderline from JSON:", json);
//     },

//     export_for_printing() {
//         const result = super.export_for_printing();
//         result.parent_line_id = this.parent_line_id;
//         result.portion = this.portion;
//         return result;
//     },

//     can_be_merged_with(other_line) {
//         const base = super.can_be_merged_with(other_line);
//         const shouldSeparate =
//             this.pos.config.modifier_product_always_separate_order_line &&
//             other_line.get_product()?.is_modifier;

//         if (shouldSeparate) {
//             return false;
//         }
//         return base;
//     },
// });

// ----------------------------
// Patch Orderline with custom fields
// ----------------------------
// patch(Orderline.prototype, {
//     setup() {
//         super.setup(...arguments);
//         this.parent_line_id = this.parent_line_id;
//         this.portion = this.portion || false;
//         //console.log("[PizzaModifiers] Orderline setup: parent_line_id =", this.parent_line_id, ", portion =", this.portion);
//     },

//     set_parent_line_id(line_id) {
//         this.parent_line_id = line_id;

//         this.trigger("change", this);
//         //console.log("[PizzaModifiers] Set parent_line_id:", line_id);
//     },

//     get_parent_line_id() {
//         return this.parent_line_id;
//     },

//     set_portion(portion) {
//         this.portion = portion;
//         this.trigger("change", this);
//         ////console.log("[PizzaModifiers] Set portion:", portion);
//     },

//     get_portion() {
//         return this.portion;
//     },

//     clone() {
//         const line = super.clone();
//         line.parent_line_id = this.parent_line_id;
//         line.portion = this.portion;
//        // //console.log("[PizzaModifiers] Cloned orderline:", line);
//         return line;
//     },

//     export_as_JSON() {
//         const json = super.export_as_JSON();
//         json.parent_line_id = this.parent_line_id;
//         json.portion = this.portion;
//        //console.log("[PizzaModifiers] Export orderline JSON:", json);
//         return json;
//     },

//     init_from_JSON(json) {
//         super.init_from_JSON(json);
//         this.parent_line_id = json.parent_line_id;
//         this.portion = json.portion;
//         //console.log("[PizzaModifiers] Init orderline from JSON:", json);
//     },

//     export_for_printing() {
//         const result = super.export_for_printing();
//         result.parent_line_id = this.parent_line_id;
//         result.portion = this.portion;
//        //console.log("[PizzaModifiers] Export for printing:", result.parent_line_id);
//        //console.log("[PizzaModifiers] Export for printing:", result);
//         return result;
//     },

//     can_be_merged_with(other_line) {
//         const base = super.can_be_merged_with(other_line);
//         const shouldSeparate =
//             this.pos.config.modifier_product_always_separate_order_line &&
//             other_line.get_product()?.is_modifier;

//         if (shouldSeparate) {
//           //  //console.log("[PizzaModifiers] Preventing merge due to modifier setting");
//             return false;
//         }
//         return base;
//     },
//  });
