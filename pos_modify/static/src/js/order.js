/** @odoo-module **/
/** @odoo-module */

import { Order, Orderline } from "@point_of_sale/app/store/models";
import { patch } from "@web/core/utils/patch";

// --- Patch Order ---
patch(Order.prototype, {
    /**
     * Add a modifier product under a parent line.
     */
    modifier_product(modifierProduct, options = {}) {
        const parentCid = options.extras?.modifier_parent_uid;
        const parentLine = this.get_orderline_by_cid(parentCid);

        if (!parentLine) {
            console.warn("[POS] No valid parent line for modifier:", modifierProduct.display_name);
            return null;
        }

        // Use base add_product to add the modifier
        const modifierLine = super.add_product.call(this, modifierProduct, {
            ...options,
            merge: false,
            extras: {
                ...options.extras,
                is_modifier: true,
                modifier_parent_uid: parentCid,
            },
        });

        // Remove from main orderlines list
        const idx = this.orderlines.indexOf(modifierLine);
        if (idx !== -1) {
            this.orderlines.splice(idx, 1);
        }

        // Attach to parent as modifier
        if (!parentLine.modifierChildren) {
            parentLine.modifierChildren = [];
        }
        parentLine.modifierChildren.push(modifierLine);

        return modifierLine;
    },

    /**
     * Helper to find orderline by cid.
     */
    get_orderline_by_cid(cid) {
        return this.orderlines.find(line => line.cid === cid);
    },

    /**
     * Rebuild parent-child modifier relationships after loading.
     */
    sync_modifier_children() {
    const linesByCid = Object.fromEntries(this.orderlines.map(line => [line.cid, line]));
    for (const line of this.orderlines) {
        const parentCid = line.modifier_parent_uid;
        if (parentCid && linesByCid[parentCid]) {
            const parent = linesByCid[parentCid];
            if (!parent.modifierChildren) {
                parent.modifierChildren = [];
            }
            parent.modifierChildren.push(line);
        }
    }

    // Debug: show parent-child relationship
    console.log("✅ Modifier sync_modifier_children:");
    for (const line of this.orderlines) {
        if (line.modifierChildren && line.modifierChildren.length) {
            console.log(`Parent Line: ${line.get_product().display_name} [CID: ${line.cid}]`);
            for (const mod of line.modifierChildren) {
                console.log(`  ↳ Modifier: ${mod.get_product().display_name} [CID: ${mod.cid}]`);
            }
        }
    }
},


    /**
     * Restore modifier links after JSON import.
     */
    init_from_JSON(json) {
        super.init_from_JSON(json);
        this.sync_modifier_children();
    },
});

// --- Patch Orderline ---
patch(Orderline.prototype, {
    /**
     * Save modifier info.
     */
    export_as_JSON() {
        const json = super.export_as_JSON();
        json.modifier_parent_uid = this.modifier_parent_uid;
        json.is_modifier = this.is_modifier;
        return json;
    },
    set_modifier_lines(modifiers) {
        this.selected_modifiers = modifiers || [];
        console.log("✅ set_modifier_lines:", this.selected_modifiers);
    },


    /**
     * Load modifier info.
     */
    init_from_JSON(json) {
        super.init_from_JSON(json);
        this.modifier_parent_uid = json.modifier_parent_uid;
        this.is_modifier = json.is_modifier;
    },
});

// import { Order,Orderline } from "@point_of_sale/app/store/models";
// import { patch } from "@web/core/utils/patch";

// patch(Order.prototype, {

//         sync_modifier_children() {
//         const linesByCid = Object.fromEntries(this.orderlines.map(line => [line.cid, line]));
//         for (const line of this.orderlines) {
//             const parentCid = line.modifier_parent_uid;
//             if (parentCid && linesByCid[parentCid]) {
//                 const parent = linesByCid[parentCid];
//                 if (!parent.modifierChildren) {
//                     parent.modifierChildren = [];
//                 }
//                 parent.modifierChildren.push(line);
//             }
//         }
//     },

//     init_from_JSON(json) {
//         super.init_from_JSON(json);
//         this.sync_modifier_children();
//     },
//     // Modifier product addition
//     modifier_product(modifierProduct, options = {}) {
//         const parentLine = this.get_orderline_by_cid(options.extras?.modifier_parent_uid);
//         if (!parentLine) {
//             console.warn("[POS] No valid parent line found for modifier:", modifierProduct.display_name);
//             return null;
//         }

//      //   Call original add_product with `super`
//         const modifierLine = super.add_product.call(this, modifierProduct, {
//             ...options,
//             merge: false,
//             extras: {
//                 ...options.extras,
//                 is_modifier: true,
//                 modifier_parent_uid: parentLine.cid,
//             },
//         });

//         console.log('modifierLine',modifierLine);

//         // Remove from main orderlines
//         const idx = this.orderlines.indexOf(modifierLine);
//         if (idx !== -1) {
//             this.orderlines.splice(idx, 1);
//         }

//         // Attach to parent as child
//         if (!parentLine.modifierChildren) {
//             parentLine.modifierChildren = [];
//         }
//         parentLine.modifierChildren.push(modifierLine);

//         return modifierLine;
//     },

//     // Helper method to find line by cid
//     get_orderline_by_cid(cid) {
//         return this.orderlines.find(l => l.cid === cid);
//     },
// });



// // import { Orderline } from "@point_of_sale/app/store/models";
// // import { patch } from "@web/core/utils/patch";
// // import { Order } from "@point_of_sale/app/store/models";
// patch(Orderline.prototype, {
//     setup() {
//         super.setup(...arguments);
//         const extras = this.extras || {};

//         // Store runtime relationships
//         this.modifier_parent_uid = extras.modifier_parent_uid || null;
//         this.is_modifier = extras.is_modifier || false;

//         // Modifier data attached to parent line
//         this.selected_modifiers = [];
//         this.modifierChildren = [];
//     },

//       getDisplayData() {
//         return {
//             ...super.getDisplayData(),
//            selected_modifiers: this.selected_modifiers || [],
//         };
//     },

//     is_modifier_line() {
//         return !!this.modifier_parent_uid;
//     },

//     set_modifier_lines(modifiers) {
//         this.selected_modifiers = modifiers || [];
//         console.log("✅ set_modifier_lines:", this.selected_modifiers);
//     },

//     get_parent_line() {
//         return this.order.orderlines.find(line => line.cid === this.modifier_parent_uid);
//     },

//     export_as_JSON() {
//         const json = super.export_as_JSON();
//         json.modifier_parent_uid = this.modifier_parent_uid || null;
//         json.is_modifier = this.is_modifier || false;
//         json.selected_modifiers = this.selected_modifiers || [];
//         return json;
//     },

//     init_from_JSON(json) {
//         super.init_from_JSON(json);
//         this.modifier_parent_uid = json.modifier_parent_uid || null;
//         this.is_modifier = json.is_modifier || false;
//         this.selected_modifiers = json.selected_modifiers || [];
//     },

//     export_for_printing() {
//         const json = super.export_for_printing();
//         json.modifier_parent_uid = this.modifier_parent_uid || null;
//         json.is_modifier = this.is_modifier || false;
//         json.selected_modifiers = this.selected_modifiers || [];
//         return json;
//     },

//     // Optional: use this if you want to rehydrate parent-children on reload
//     after_init_from_JSON(order) {
//         const linesByCid = Object.fromEntries(order.orderlines.map(line => [line.cid, line]));

//         for (const line of order.orderlines) {
//             const parentCid = line.modifier_parent_uid;
//             if (parentCid && linesByCid[parentCid]) {
//                 const parentLine = linesByCid[parentCid];
//                 if (!parentLine.modifierChildren) {
//                     parentLine.modifierChildren = [];
//                 }
//                 parentLine.modifierChildren.push(line);
//             }
//         }
//     },
// });



// const originalAddProduct = Order.prototype.add_product;

// patch(Order.prototype, {
//     get_product() {
//         return this.product;
//     },

//     add_modifier_product(modifierProduct, parentLine) {
//         // Use original method to add the modifier line
//         const modifierLine = originalAddProduct.call(this, modifierProduct, {
//             quantity: 1,
//             price: modifierProduct.get_price(),
//             extras: {
//                 is_modifier: true,
//                 modifier_parent_uid: parentLine.cid,
//             },
//         });

//         // Remove from main orderlines if it was added
//         const index = this.orderlines.indexOf(modifierLine);
//         if (index !== -1) {
//             this.orderlines.splice(index, 1);
//         }

//         // Add to modifierChildren
//         if (!parentLine.modifierChildren) {
//             parentLine.modifierChildren = [];
//         }
//         parentLine.modifierChildren.push(modifierLine);

//         return modifierLine;
//     },
// });
// patch(Order.prototype, {
//     get_product() {
//         return this.product;
//     },
//     add_modifier_line(modifierProduct, parentLine) {
//         // Do not add modifier as standalone line
//         const order = this;

//         const modifierLine = order.add_product(modifierProduct, {
//             quantity: 1,
//             price: modifierProduct.get_price(),
//             extras: {
//                 is_modifier: true,
//                 modifier_parent_uid: parentLine.cid,
//             },
//         });

//         // Immediately remove it from regular orderlines
//         const lines = order.orderlines.filter(l => l !== parentLine);
//         const index = lines.indexOf(modifierLine);
//         if (index !== -1) {
//             order.orderlines.splice(index, 1);
//         }

//         // Attach it as a child line
//         if (!parentLine.modifierChildren) {
//             parentLine.modifierChildren = [];
//         }
//         parentLine.modifierChildren.push(modifierLine);
//     },
// });

/** @odoo-module **/

// import { Orderline } from "@point_of_sale/app/store/models";
// import { patch } from "@web/core/utils/patch";

// patch(Orderline.prototype, {
//     setup() {
//         super.setup(...arguments);
//         if (this.extras?.modifier_parent_uid) {
//             this.modifier_parent_uid = this.extras.modifier_parent_uid;
//         }
//         if (this.extras?.is_modifier) {
//             this.is_modifier = true;
//         }
//     },

//     is_modifier_line() {
//         return !!this.modifier_parent_uid;
//     },

//     set_modifier_lines(modifier) {
//         this.selected_modifiers = modifier || [];
//         console.log("✅ Modifiers set:", this.selected_modifiers);
//     },


//     get_parent_line() {
//         return this.order.orderlines.find(line => line.cid === this.modifier_parent_uid);
//     },

//     export_as_JSON() {
//         const json = super.export_as_JSON();
//         json.modifier_parent_uid = this.modifier_parent_uid || null;
//         json.is_modifier = this.is_modifier || false;
//         return json;
//     },

//     init_from_JSON(json) {
//         super.init_from_JSON(json);
//         this.modifier_parent_uid = json.modifier_parent_uid || null;
//         this.is_modifier = json.is_modifier || false;
//     }
// });

/////////////////////////
/** @odoo-module **/

// import { Orderline } from "@point_of_sale/app/store/models";
// import { patch } from "@web/core/utils/patch";

// patch(Orderline.prototype, {
//     setup() {
//         super.setup(...arguments);
//         this.modifier_parent_uid = this.modifier_parent_uid || null;
//     },
//     set_modifier_lines(modifier) {
//         this.selected_modifiers = modifier || [];
//         console.log("✅ Modifiers set:", this.selected_modifiers);
//     },

//     set_options(options) {
//         super.set_options(...arguments);
//         if (options.extras) {
//             if (options.extras.modifier_parent_uid) {
//                 this.modifier_parent_uid = options.extras.modifier_parent_uid;
//                 console.log("🔗 Set modifier_parent_uid:", this.modifier_parent_uid);
//             }
//             if (options.extras.is_modifier) {
//                 this.is_modifier = true;
//             }
//         }
//     },

//     getDisplayData() {
//         return {
//             ...super.getDisplayData(),
//            selected_modifiers: this.selected_modifiers || [],
//         };
//     },

//     export_as_JSON() {
//         const json = super.export_as_JSON();
//         json.modifier_parent_uid = this.modifier_parent_uid;
//         json.is_modifier = this.is_modifier;
//         return json;
//     },

//     init_from_JSON(json) {
//         super.init_from_JSON(json);
//         this.modifier_parent_uid = json.modifier_parent_uid || null;
//         this.is_modifier = json.is_modifier || false;
//     }
// });



// ????????????????????/
// import { patch } from "@web/core/utils/patch";
// import { Orderline } from "@point_of_sale/app/store/models";

// patch(Orderline.prototype, {
//     getDisplayData() {
//         return {
//             ...super.getDisplayData(),
//             selected_modifiers: this.selected_modifiers || [],
//         };
//     },

//     set_modifier_lines(modifier) {
//         this.selected_modifiers = modifier || [];
//         console.log("✅ Modifiers set:", this.selected_modifiers);
//     },

//     get_modifiers_subtotal() {
//         return (this.selected_modifiers || []).reduce((sum, mod) => {
//             return sum + (mod.price || 0) * (mod.qty || 1);
//         }, 0);
//     },

//     // get_display_price() {
//     //     const base = super.get_display_price();
//     //     const modifierTotal = this.get_modifiers_subtotal();
//     //     console.log(`[💰 Price Calc] Base: ${base}, Modifiers: ${modifierTotal}`);
//     //     return base + modifierTotal;
//     // },

//     export_as_JSON() {
//         const json = super.export_as_JSON();
//         json.modifier_json = this.selected_modifiers || [];
//         return json;
//     },

//     init_from_JSON(json) {
//         super.init_from_JSON(json);
//         this.selected_modifiers = json.modifier_json || json.selected_modifiers || [];
//     },

//     get_line_rendering_context() {
//         const context = super.get_line_rendering_context();
//         context.modifiers = this.selected_modifiers || [];
//         context.modifiers_subtotal = this.get_modifiers_subtotal();
//         return context;
//     },

//     export_for_printing() {
//         const json = super.export_for_printing();
//         json.selected_modifiers = this.selected_modifiers || [];
//         json.modifiers_subtotal = this.get_modifiers_subtotal();
//         return json;
//     },

// });







// import { Order } from "@point_of_sale/app/store/models";
// import { patch } from "@web/core/utils/patch";

// patch(Order.prototype, {
//     /**
//      * Add a modifier line linked to a main order line
//     //  * @param {Object} product - Product to add as modifier
//     //  * @param {Object} parentLine - Main product's order line
//     //  * @param {Number} quantity - Quantity of the modifier (default: 1)
//     //  */
//     // add_modifier_line(product, parentLine, quantity = 1) {
//     //     const line = this.add_product(product, {
//     //         quantity: quantity,
//     //         extras: {
//     //             modifier_parent_id: parentLine.product_tmpl_id,
//     //         },
//     //     });

//     //     // Optional: Keep reference to parent line's UID for grouping
//     //     line.modifier_parent_id = parentLine.uuid;

//     //     return line;
//     // },
// });


// import { patch } from "@web/core/utils/patch";
// import { Order, Orderline } from "@point_of_sale/app/store/models";
// import { format_currency } from "@point_of_sale/app/utils/format";

// patch(Order.prototype, {
//     add_modifier_line(parentLine, modifierProductId, modifierPrice = 0) {
//         const product = this.pos.db.get_product_by_id(modifierProductId);
//         if (!product || !parentLine) {
//             console.warn("⛔ Invalid product or parentLine");
//             return;
//         }

//         const line = new Orderline({}, {
//             pos: this.pos,
//             order: this,
//             product: product,
//         });

//         line.modifier_parent_id = parentLine.product.id;
//         this.add_orderline(line);

//         if (modifierPrice) {
//             line.set_unit_price(modifierPrice);
//         }

//         return line;
//     },
// });
// console.log("✅ Patched Order.add_modifier_line with modifierPrice param");


// // import { Orderline } from "@point_of_sale/app/store/models";
// // import { patch } from "@web/core/utils/patch";
// // import { Order } from "@point_of_sale/app/store/models";
// // // import { format_currency } from "@point_of_sale/app/utils/formatting";


// // // 🧩 Patch Orderline to support modifier_parent_id
// patch(Orderline.prototype, {
//     setup() {
//         super.setup(...arguments);
//         this.modifier_parent_id = this.modifier_parent_id || null;
//         //  this.selected_modifiers = [];
//     },

//   getDisplayData() {
//     const base = super.getDisplayData();
//     return {
//         ...base,
//         selected_modifiers: this.selected_modifiers || [],
//         formatted_unit_price: format_currency(this.pos, this.price),
//     };
// },

//     export_as_JSON() {
//         const json = super.export_as_JSON();
//         json.modifier_parent_id = this.modifier_parent_id || null;
//         return json;
//     },

//     init_from_JSON(json) {
//         super.init_from_JSON(json);
//         this.modifier_parent_id = json.modifier_parent_id || null;
//     },

//     is_modifier_line() {
//         return !!this.modifier_parent_id;
//     },
//      add_modifier_line(parentLine, modifierProductId, price = 0) {
//         const modifierProduct = this.pos.db.get_product_by_id(modifierProductId);
//         if (!modifierProduct || !parentLine) {
//             console.warn("❌ Modifier product or parent line missing");
//             return;
//         }

//         const modifierLine = new Orderline({}, {
//             pos: this.pos,
//             order: this,
//             product: modifierProduct,
//         });

//         // 🔗 Link to parent product (using product_tmpl_id or ID)
//         modifierLine.modifier_parent_id = parentLine.product.product_tmpl_id;

//         if (price) {
//             modifierLine.set_unit_price(price);
//         }

//         this.add_orderline(modifierLine);

//         console.log("✅ Modifier added:", modifierLine.product.display_name, "↪ Parent tmpl_id:", modifierLine.modifier_parent_id);

//         return modifierLine;
//     },
// });

// // 🧩 Patch Order to add utility method for modifier lines
// // patch(Order.prototype, {
// //     add_modifier_line(parentLine, modifierProductId, price = 0) {
// //         const modifierProduct = this.pos.db.get_product_by_id(modifierProductId);
// //         if (!modifierProduct || !parentLine) {
// //             console.warn("❌ Modifier product or parent line missing");
// //             return;
// //         }

// //         const modifierLine = new Orderline({}, {
// //             pos: this.pos,
// //             order: this,
// //             product: modifierProduct,
// //         });

// //         // 🔗 Link to parent product (using product_tmpl_id or ID)
// //         modifierLine.modifier_parent_id = parentLine.product.product_tmpl_id;

// //         if (price) {
// //             modifierLine.set_unit_price(price);
// //         }

// //         this.add_orderline(modifierLine);

// //         console.log("✅ Modifier added:", modifierLine.product.display_name, "↪ Parent tmpl_id:", modifierLine.modifier_parent_id);

// //         return modifierLine;
// //     },
// // });


// import { Orderline } from "@point_of_sale/app/generic_components/orderline/orderline";
// import { patch } from "@web/core/utils/patch";
// import { Order } from "@point_of_sale/app/store/models";

// // 🧩 Patch Orderline to support modifier_parent_id
// patch(Orderline.prototype, {
//     setup() {
//         super.setup(...arguments);
//         this.modifier_parent_id = this.modifier_parent_id || null;
//     },

//     export_as_JSON() {
//         const json = super.export_as_JSON();
//         json.modifier_parent_id = this.modifier_parent_id || null;
//         return json;
//     },

//     init_from_JSON(json) {
//         super.init_from_JSON(json);
//         this.modifier_parent_id = json.modifier_parent_id || null;
//     },

//     is_modifier_line() {
//         return !!this.modifier_parent_id;
//     },
// });

// // 🧩 Optional: Patch Order to add a utility for creating modifier lines
//         patch(Order.prototype, {
//             add_modifier_line(parentLine, modifierProductId, price = 0) {
//                 const modifierProduct = this.pos.db.get_product_by_id(modifierProductId);
//                 if (!modifierProduct || !parentLine) return;

//                 const Orderline = this.pos.Orderline;  // ✅ Correct way to access the Orderline class
//                 const modifierLine = new Orderline({}, {
//                     pos: this.pos,
//                     order: this,
//                     product: modifierProduct,
//                 });

//                 // Link to parent
//                 modifierLine.modifier_parent_id = parentLine.product.id;
//                 this.add_orderline(modifierLine);

//                 // Set custom price
//                 if (price) {
//                     modifierLine.set_unit_price(price);
//                 }

//                 return modifierLine;
//             }
//         });

// import { patch } from "@web/core/utils/patch";
// import { Orderline } from "@point_of_sale/app/store/models";




// // Patch Orderline to support `modifier_parent_id`
// patch(Orderline.prototype, {
//     setup() {
//         super.setup(...arguments);
//         this.modifier_parent_id = this.modifier_parent_id || null;
//     },

//     export_as_JSON() {
//         const json = super.export_as_JSON();
//         // Save modifier parent product template ID (if any)
//         json.modifier_parent_id = this.modifier_parent_id || null;
//         console.log(' json.modifier_parent_id', json.modifier_parent_id);
//         return json;
//     },

//     init_from_JSON(json) {
//         super.init_from_JSON(json);
//         // Restore the modifier_parent_id
//         this.modifier_parent_id = json.modifier_parent_id || null;
//     },

//     // Optional: Include a helper to check if this line is a modifier
//     is_modifier_line() {
//         return !!this.modifier_parent_id;
//     },
// });


//🧩 Optional: Patch Order to add a utility for creating modifier lines

// // i

// patch(Orderline.prototype, {
//     //     setup() {
//     //     super.setup(...arguments);
//     //     this.pos = usePos// ✅ Safe assignment
//     //     this.selected_modifiers = [];
//     // },

//     // onRemoveModifier(modId) {
//     //     this.selected_modifiers = (this.selected_modifiers || []).filter(mod => mod.id !== modId);
//     //     this.trigger("change", this); // ✅ Notify UI
//     // },
  

//     // getDisplayData(){
//     // return{
//     //     ...super.getDisplayData(),
//     //     // is_modifier:this.get_product().is_modifier,
//     //     // modifier_grp_ids:this.get_product().modifier_grp_ids,
//     //     // modifier_ids:this.get_product().modifier_grp_ids,
//     //      selected_modifiers: this.selected_modifiers || [],
       
//     // }
//     // },
 
//     // set_modifier_lines(modifiers) {
//     //     this.selected_modifiers = modifiers || [];
//     //     console.log("✅ Modifiers set:", this.selected_modifiers);
//     // },

//     // get_modifiers_subtotal() {
//     //     return (this.selected_modifiers || []).reduce((sum, mod) => {
//     //         return sum + (mod.price || 0) * (mod.qty || 1);
//     //     }, 0);
//     // },

//     // get_display_price() {
//     //     const base = super.get_display_price();
//     //     const modifierTotal = this.get_modifiers_subtotal();
//     //     console.log(`[💰 Price Calc] Base: ${base}, Modifiers: ${modifierTotal}`);
//     //     return base ;
//     // },

//     // export_as_JSON() {
//     //     const json = super.export_as_JSON();
//     //     json.selected_modifiers = this.selected_modifiers || [];
//     //     json.modifier_json = this.selected_modifiers;
//     //        console.log('json.selected_modifiers ',json.modifier_json);
//     //     console.log('json.selected_modifiers ',json.selected_modifiers);
//     //     return json;
//     // },

//     // init_from_JSON(json) {
//     //     super.init_from_JSON(json);
//     //     this.selected_modifiers = json.selected_modifiers || [];
//     //     this.selected_modifiers = json.modifier_json || [];


//     // },

//     // get_line_rendering_context() {
//     //     const context = super.get_line_rendering_context();
//     //     context.modifiers = this.selected_modifiers || [];
//     //     context.modifiers_subtotal = this.get_modifiers_subtotal();
//     //     return context;
//     // },

//     // export_for_printing() {
//     //     const json = super.export_for_printing();
//     //     json.selected_modifiers = this.selected_modifiers || [];
//     //     console.log(' printing json.selected_modifiers ',json.selected_modifiers);
//     //     json.modifiers_subtotal = this.get_modifiers_subtotal();
//     //     return json;
//     // }
// });
