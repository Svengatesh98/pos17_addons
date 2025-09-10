// /** @odoo-module **/

// import { patch } from "@web/core/utils/patch";
// import { Orderline } from "@point_of_sale/app/store/models";

// patch(Orderline.prototype, {
//     setup() {
//         super.setup(...arguments);
//         this.selected_modifiers = this.selected_modifiers || [];
//         this.modifier_parent_id = this.modifier_parent_id || null;
//         console.log('this.selected_modifiers',this.selected_modifiers)
//         console.log("🔄 setup: modifier_parent_id =", this.modifier_parent_id);
//     },

//     /**
//      * Set selected modifiers for this orderline.
//      */
//     set_modifier_lines(modifiers) {
//         this.selected_modifiers = modifiers || [];
//         console.log("✅ Modifiers set for orderline:", this.selected_modifiers);
//     },

//     /**
//      * Get subtotal of all selected modifiers.
//      */
//     get_modifiers_subtotal() {
//         return (this.selected_modifiers || []).reduce((sum, mod) => {
//             return sum + (mod.price || 0) * (mod.qty || 1);
//         }, 0);
//     },

//     /**
//      * Override price display to include modifiers.
//      */
//     get_display_price() {
//         const base = super.get_display_price();
//         const modifierTotal = this.get_modifiers_subtotal();
//         return base + modifierTotal;
//     },

//     /**
//      * Data used in Order screen.
//      */
//     // getDisplayData() {
//     //     return {
//     //         ...super.getDisplayData(),
//     //         selected_modifiers: this.selected_modifiers || [],
//     //         modifier_parent_id: this.modifier_parent_id || null,
//     //     };
//     // },

//     // getDisplayData() {
//     //     const data = {
//     //         ...super.getDisplayData(),
//     //         selected_modifiers: this.selected_modifiers || [],
//     //         modifier_parent_id: this.modifier_parent_id || null,
//     //     };

//     //     console.log("🔎 getDisplayData() →", data);
//     //     return data;
//     // },

//     // Inside your Orderline model patch
// getDisplayData() {
//     const data = {
//         ...super.getDisplayData(),
//         selected_modifiers: (this.selected_modifiers || []).map((m) => {
//             return {
//                 id: m.id,
//                 name: Array.isArray(m.name) ? m.name[1] : m.name,
//                 product_id: Array.isArray(m.product_id) ? m.product_id[0] : m.product_id,
//                 desc: m.desc,
//                 qty: m.qty,
//                 price: m.price,
//             };
//         }),
//         modifier_parent_id: this.modifier_parent_id || null,
//     };

//     console.log("🔎 Clean getDisplayData() →", data);
//     return data;
// },


//     /**
//      * Data used in Ticket Screen (left side).
//      */
//     get_line_rendering_context() {
//         const context = super.get_line_rendering_context();
//         context.modifiers = this.selected_modifiers || [];
//         context.modifiers_subtotal = this.get_modifiers_subtotal();
//         context.modifier_parent_id = this.modifier_parent_id || null;
//         return context;
//     },

//     /**
//      * Used for receipt/invoice printing.
//      */
//     export_for_printing() {
//         const json = super.export_for_printing();
//         json.selected_modifiers = this.selected_modifiers || [];
//         json.modifiers_subtotal = this.get_modifiers_subtotal();
//         json.modifier_parent_id = this.modifier_parent_id || null;
//         return json;
//     },

//     /**
//      * Export orderline to backend (includes modifiers).
//      */
//     export_as_JSON() {
//         const json = super.export_as_JSON(...arguments);
//         json.modifier_json = this.selected_modifiers.map((mod) => ({
//             id: mod.id,
//             name: Array.isArray(mod.name) ? mod.name : [mod.name],
//             price: mod.price || 0,
//             qty: mod.qty || 1,
//             product_id: Array.isArray(mod.product_id) ? mod.product_id : [mod.product_id],
//             desc: mod.desc || '',
//         }));
//         json.modifier_parent_id = this.modifier_parent_id || null;
//         console.log("📦 export_as_JSON: modifier_parent_id =", this.modifier_parent_id);
//         return json;
//     },

//     /**
//      * Restore orderline (e.g., reload session).
//      */
//     // init_from_JSON(json) {
//     //     super.init_from_JSON(json);
//     //     this.modifier_parent_id = json.modifier_parent_id || null;
//     //     this.selected_modifiers = json.selected_modifiers || [];
//     //     console.log("♻️ init_from_JSON: modifier_parent_id =", this.modifier_parent_id);
//     // },

//     init_from_JSON(json) {
//     super.init_from_JSON(json);
//     this.modifier_parent_id = json.modifier_parent_id || null;
//     this.selected_modifiers = json.modifier_json || [];
//     console.log("♻️ init_from_JSON restored modifiers →", this.selected_modifiers);
// }

// });

// 


/** @odoo-module **/
 
import { patch } from "@web/core/utils/patch";
import { Order, Orderline } from "@point_of_sale/app/store/models";
 
patch(Order.prototype, {
    /**
     * Attach modifier lines to a parent orderline
     * @param {Object} parentLine - The main product's orderline
     * @param {Array} selectedModifiers - Array of modifier objects
     */
    add_modifier_lines(parentLine, selectedModifiers) {
        if (!parentLine) {
            console.error("❌ No parent line to attach modifiers.");
            return;
        }
 
        for (const modifier of selectedModifiers) {
            // Extract product_id from modifier.name
            let productId = modifier.name;
            if (Array.isArray(productId)) {
                productId = productId[0]; // [id, display_name] → take id
            }
 
            // Find product in POS DB
            const product = this.pos.db.get_product_by_id(productId);
            if (!product) {
                console.warn("⚠️ Product not found in POS DB for ID:", productId);
                continue;
            }
 
            // Create child orderline
            const line = this.add_product(product, {
                price: modifier.price || product.lst_price,
                quantity: 1,
            });
 
            if (line) {
                // Link child → parent
                line.modifier_parent_id = parentLine.id;
                line.is_modifier = true;
 
                // Store extra info for backend + printing
                line.modifier_json = {
                    product_id: product.id,
                    name: product.display_name,
                    desc: modifier.desc || product.desc || "",
                    price: modifier.price || product.lst_price,
                };
 
                console.log(
                    `✅ Modifier attached → ${product.display_name} (${line.modifier_json.desc})`
                );
            }
        }
    },
});
patch(Orderline.prototype, {
    setup() {
        super.setup(...arguments);
        this.selected_modifiers = this.selected_modifiers || [];
        this.modifier_parent_id = this.modifier_parent_id || null;
        this.modifier_json = [];
        console.log('this.selected_modifiers', this.selected_modifiers)
        console.log("🔄 setup: modifier_parent_id =", this.modifier_parent_id);
    },
 
 
 
 
    /**
     * Set selected modifiers for this orderline.
     */
    set_modifier_lines(modifiers) {
        this.selected_modifiers = modifiers || [];
        console.log("✅ Modifiers set for orderline:", this.selected_modifiers);
    },
 
    /**
     * Get subtotal of all selected modifiers.
     */
    get_modifiers_subtotal() {
        return (this.selected_modifiers || []).reduce((sum, mod) => {
            return sum + (mod.price || 0) * (mod.qty || 1);
        }, 0);
    },
 
    /**
     * Override price display to include modifiers.
     */
    get_display_price() {
        const base = super.get_display_price();
        const modifierTotal = this.get_modifiers_subtotal();
        return base + modifierTotal;
    },
 
 
 
    // Inside your Orderline model patch
    getDisplayData() {
        const data = {
            ...super.getDisplayData(),
            selected_modifiers: (this.selected_modifiers || []).map((m) => {
                return {
                    id: m.id,
                    name: Array.isArray(m.name) ? m.name[1] : m.name,
                    product_id: Array.isArray(m.product_id) ? m.product_id[0] : m.product_id,
                    desc: m.desc,
                    qty: m.qty,
                    price: m.price,
                };
            }),
            modifier_parent_id: this.modifier_parent_id || null,
        };
 
        console.log("🔎 Clean getDisplayData() →", data);
        return data;
    },
 
 
    /**
     * Data used in Ticket Screen (left side).
     */
    get_line_rendering_context() {
        const context = super.get_line_rendering_context();
        context.modifiers = this.selected_modifiers || [];
        context.modifiers_subtotal = this.get_modifiers_subtotal();
        context.modifier_parent_id = this.modifier_parent_id || null;
        return context;
    },
 
    /**
     * Used for receipt/invoice printing.
     */
 
 
 
 
    export_as_JSON() {
        const json = super.export_as_JSON(...arguments); // call original export_as_JSON
 
        // Include selected modifiers
        json.selected_modifiers = (this.selected_modifiers || []).map(mod => ({
            id: mod.id,
            name: mod.name,
            desc: mod.desc,
            price: mod.price,
            product_id: mod.product_id,
            qty: mod.qty,
            modifier_parent_id: mod.modifier_parent_id
        }));
           json.modifier_json = this.modifier_json;
 
        // Include parent link if this line itself is a modifier
        json.modifier_parent_id = this.modifier_parent_id || null;
 
        // Include any other fields you want from getDisplayData
        json.productName = this.product.display_name;
        json.price_without_discount = this.get_base_price ? this.get_base_price() : this.price;
        json.unitPrice = this.get_unit_price ? this.get_unit_price() : this.price;
        json.qty = this.quantity;
        console.log('json-------------------------',json)
 
        return json;
    },
 
    init_from_JSON(json) {
        super.init_from_JSON(json);
        this.modifier_json = json.modifier_json || [];
        this.modifier_parent_id = json.modifier_parent_id || null;
        this.selected_modifiers = json.selected_modifiers || [];
        console.log("♻️ init_from_JSON restored modifiers →", this.selected_modifiers);
    },
 
    export_as_JSON() {
        const json = super.export_as_JSON(...arguments);
 
        // Normalize modifiers into plain objects
        const mods = (this.selected_modifiers || []).map(mod => ({
            id: mod.id || null,
            name: mod.name || "",
            desc: mod.desc || "",
            price: mod.price || 0,
            product_id: mod.product_id || null,
            qty: mod.qty || 1,
            modifier_parent_id: this.id || null,
        }));
 
        // Store modifiers under both keys if you need
        json.selected_modifiers = mods;
        json.modifier_json = mods;   // <-- now no Proxy, pure array
 
        // Parent reference if this line itself is a modifier
        json.modifier_parent_id = this.modifier_parent_id || null;
 
        // Extra product details for backend/report
        json.productName = this.product?.display_name || "";
        json.price_without_discount = this.get_base_price ? this.get_base_price() : this.price;
        json.unitPrice = this.get_unit_price ? this.get_unit_price() : this.price;
        json.qty = this.quantity;
 
        console.log("✅ export_as_JSON:2222222222222222222222222222222222222222222222222", json);
        return json;
    },
 
 
 
    export_for_printing() {
        const json = super.export_for_printing();
 
 
        json.modifiers_subtotal = this.get_modifiers_subtotal();
        json.modifier_parent_id = this.modifier_parent_id || null;
 
 
        console.log('jisooooooooooooooooooooooo------------------------', json)
        return json;
    },
 
});
 
 
 