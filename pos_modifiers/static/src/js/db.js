/** @odoo-module **/

import { Orderline } from "@point_of_sale/app/generic_components/orderline/orderline";
import { patch } from "@web/core/utils/patch";

import { registry } from "@web/core/registry";
patch(Orderline.prototype, {
    setup() {
        super.setup();
    },
    get addedClasses() {
        const res = super.addedClasses;
        if (this.modifier_parent_id) {
            res["is-modifier-line"] = true;
        }
        return res;
    }

    // get addedClasses() {
    //     const res = super.addedClasses;
    //     return {
    //         ...res,
    //         modifier: this.line.parent_line_id ? true : false,
    //     };
    // },

    // get displayName() {
    //     if (this.line.parent_line_id && this.line.modifier_name) {
    //         return `↳ ${this.line.modifier_name}`;
    //     }
    //     return super.displayName;
    // },
})



// import { patch } from "@web/core/utils/patch";
// import { Orderline } from "@point_of_sale/app/generic_components/orderline/orderline";
// import { useState } from "@odoo/owl";

// patch(Orderline.prototype, {
//     setup() {
//         super.setup();

//         // Make modifiers reactive using useState()
//         this.state = useState({
//             modifiers: this.props.line.selected_modifiers || [],
//         });

//         // Optional debug log
//         console.log("📦 Reactive modifiers:", this.state.modifiers);
//     },
// });
// patch(Orderline.prototype, {
//     set_modifier_lines(modifiers) {
//         this.selected_modifiers = modifiers || [];

//         // If in OWL component, also update state (if available)
//         if (this.component && this.component.state) {
//             this.component.state.modifiers = [...this.selected_modifiers];
//         }

//         console.log("✅ Modifier lines updated & state synced.");
//     }
// });






// import { patch } from "@web/core/utils/patch";
// import { PosDB } from "@point_of_sale/app/store/db";

// patch(PosDB.prototype, {
//     init(options) {
//         super.init(...arguments);

//         this.product_modifiers = [];
//         this.product_modifiers_by_product_tmpl = {};
//     },

//     add_product_modifiers(modifiers) {
//     this.product_modifiers = modifiers;
//     this.product_modifiers_by_product_tmpl = {};  // clear before adding

//     console.log("📦 Loading product modifiers:", modifiers);

//     modifiers.forEach(mod => {
//         const tmplId = mod.product_tmpl_id?.[0];
//         if (!tmplId) {
//             console.warn("⚠️ Skipping modifier without product_tmpl_id:", mod);
//             return;
//         }

//         if (!this.product_modifiers_by_product_tmpl[tmplId]) {
//             this.product_modifiers_by_product_tmpl[tmplId] = [];
//         }

//         this.product_modifiers_by_product_tmpl[tmplId].push(mod);
//     });

//     console.log("✅ Grouped Modifiers by Template ID:", this.product_modifiers_by_product_tmpl);
// }

// });

