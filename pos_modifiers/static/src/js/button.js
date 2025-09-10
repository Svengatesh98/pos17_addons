


/** @odoo-module **/
// import { _t } from "@web/core/l10n/translation";
// import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
// import { useService } from "@web/core/utils/hooks";
// import { ConfirmPopup } from "@point_of_sale/app/utils/confirm_popup/confirm_popup";
// import { Component } from "@odoo/owl";
// import { usePos } from "@point_of_sale/app/store/pos_hook";

// ✅ Import your custom popup
// import { ModifierTablePopup } from './ModifierTablePopup';

// export class ToppingsButton extends Component {
//     static template = "pos_modifiers.ToppingsButton";

//     setup() {
//         this.pos = usePos();
//         this.popup = useService("popup");
//     }

//     async onClick() {
//         const order = this.pos.get_order();
//         const orderline = order.get_selected_orderline();
//         if (!orderline) return;

//         const product = orderline.product;
//         const tmplId = product.product_tmpl_id;
//         const modifierLines = this.pos.product_modifiers_by_product_tmpl[tmplId] || [];

//         if (!modifierLines.length) {
//             await this.popup.add(ConfirmPopup, {
//                 title: _t("No Modifiers"),
//                 body: _t("This product has no modifiers assigned."),
//             });
//             return;
//         }
//         const { confirmed, payload } = await this.popup.add('ModifierTablePopup', {
//             modifiers: modifierLines,
//         });

//         if (confirmed && payload.length > 0) {
//             console.log("✅ Modifiers added:", payload);
//             if (!orderline.selected_modifiers) {
//                 orderline.selected_modifiers = [];
//             }
//             orderline.selected_modifiers.push(...payload);
//         }

//     }

// }
//////==========================================================================================
// /** @odoo-module **/
// import { _t } from "@web/core/l10n/translation";
// import { Component } from "@odoo/owl";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { useService } from "@web/core/utils/hooks";
// import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
// import { ConfirmPopup } from "@point_of_sale/app/utils/confirm_popup/confirm_popup"; // make sure this is correctly imported
// // ✅ Import your custom popup
// import { ModifierTablePopup } from './ModifierTablePopup';

// export class ToppingsButton extends Component {
//     static template = "pos_modifiers.ToppingsButton";

//     setup() {
//         this.pos = usePos();
//         this.popup = useService("popup");
//     }

//     async onClick() {
//         const order = this.pos.get_order();
//         const orderline = order.get_selected_orderline();
//         if (!orderline) {
//             console.warn("❌ No orderline selected.");
//             return;
//         }

//         const product = orderline.product;
//         const tmplId = product.product_tmpl_id;
//         const modifierLines = this.pos.product_modifiers_by_product_tmpl[tmplId] || [];

//         if (!modifierLines.length) {
//             await this.popup.add(ConfirmPopup, {
//                 title: _t("No Modifiers"),
//                 body: _t("This product has no modifiers assigned."),
//             });
//             return;
//         }

//         const { confirmed, payload } = await this.popup.add(ModifierTablePopup, {
//             modifiers: modifierLines,
//         });


//         // const { confirmed, payload: inputNote } = await this.popup.add(TextAreaPopup, {
//         //     startingValue: this.selectedOrderline.getNote(),
//         //     title: _t("Add internal Note"),
//         // });

//         if (confirmed && payload.length > 0) {
//             const order = this.pos.get_order();
//             const orderline = order.get_selected_orderline();
//             if (orderline) {
//                 orderline.set_modifier_lines(payload); // Must call this
//             }
//               const modifiers = orderline.selected_modifiers || [];
//                 modifiers.forEach(mod => {
//                     const name = Array.isArray(mod.name) ? mod.name[1] : mod.name;
//                     console.log("🧀 Modifier:", name, "| Price:", mod.price);
//                 });
//         }

//     }
// }

// ProductScreen.addControlButton({
//     component: ToppingsButton,
//     position: ["after", "OrderlineCustomerNoteButton"],
//     condition() {
//         return true;
//     },
// });





//////////////=============================================================================

/** @odoo-module **/

import { _t } from "@web/core/l10n/translation";
import { Component } from "@odoo/owl";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { useService } from "@web/core/utils/hooks";
import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { ConfirmPopup } from "@point_of_sale/app/utils/confirm_popup/confirm_popup";
import { ModifierTablePopup } from './ModifierTablePopup';

export class ToppingsButton extends Component {
    static template = "pos_modifiers.ToppingsButton";

    setup() {
        this.pos = usePos();
        this.popup = useService("popup");
    }

    async onClick() {
        const order = this.pos.get_order();
        const orderline = order.get_selected_orderline();
        if (!orderline) {
            console.warn("❌ No orderline selected.");
            return;
        }

        const product = orderline.product;
        const tmplId = product.product_tmpl_id;
        const modifierLines = this.pos.product_modifiers_by_product_tmpl[tmplId] || [];

        if (!modifierLines.length) {
            await this.popup.add(ConfirmPopup, {
                title: _t("No Modifiers"),
                body: _t("This product has no modifiers assigned."),
            });
            return;
        }

        const { confirmed, payload } = await this.popup.add(ModifierTablePopup, {
            orderline: orderline,
            modifiers: modifierLines,
        });

        if (confirmed && payload.length > 0) {
            // 🔽 Save selected modifiers on the parent orderline if needed (optional)
            orderline.selected_modifiers = payload;

            // Modifiers already added as separate lines with parent_line_uid inside the popup.
            // You don't need to call `set_modifier_lines()` unless you want to render them grouped in the UI or receipt.

            payload.forEach(mod => {
                const name = Array.isArray(mod.name) ? mod.name[1] : mod.name;
                console.log("🧀 Modifier:", name, "| Price:", mod.price);
            });
        }
    }
}

ProductScreen.addControlButton({
    component: ToppingsButton,
    position: ["after", "OrderlineCustomerNoteButton"],
    condition() {
        return true;
    },
});


