/** @odoo-module **/

import { AbstractAwaitablePopup } from "@point_of_sale/app/popup/abstract_awaitable_popup";
import { useState } from "@odoo/owl";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { registry } from "@web/core/registry";

export class ModifierTablePopup extends AbstractAwaitablePopup {
    static template = "pos_modifiers.ModifierTablePopup";

    setup() {
        super.setup();
        this.selectedModifiers = useState([]);
        this.pos = usePos();

        // Get the parent order line passed via props
        this.parentOrderLine = this.props.orderline || this.pos.get_order().get_selected_orderline();
    }

    onAdd(modifier) {
        const existing = this.selectedModifiers.find(m => m.id === modifier.id);
        if (existing) {
            existing.qty += 1;
        } else {
            this.selectedModifiers.push({
                ...modifier,
                qty: 1,
            });
        }
    }

    onRemove(modifier) {
        const index = this.selectedModifiers.findIndex(m => m.id === modifier.id);
        if (index !== -1) {
            const item = this.selectedModifiers[index];
            if (item.qty > 1) {
                item.qty -= 1;
            } else {
                this.selectedModifiers.splice(index, 1);
            }
        }
    }

    // getProductImageUrl(productId) {
    //     if (!productId) return "";
    //     if (Array.isArray(productId)) {
    //         productId = productId[0];
    //     } else if (typeof productId === "string") {
    //         productId = parseInt(productId.split(",")[0]);
    //     }
    //     return `/web/image?model=product.product&id=${productId}&field=image_128`;
    // }

    async getPayload() {
        return this.selectedModifiers;
    }

    // async onConfirm() {
    //     const order = this.pos.get_order();
    //     const parentOrderline = this.parentOrderLine;

    //     if (!order || !parentOrderline) {
    //         console.error("❌ No active order or parent orderline.");
    //         return;
    //     }


    //     this.selectedModifiers.forEach((modifier) => {
    //         console.log("🧀 Modifier:", modifier.desc, "| Price:", modifier.price);

    //         let rawId = modifier.product_id;
    //         console.log('rawId',rawId);
    //         let productId;

    //         if (Array.isArray(rawId)) {
    //             productId = rawId[0];
    //         } else if (typeof rawId === "object" && rawId !== null && rawId.hasOwnProperty("0")) {
    //             productId = rawId[0];
    //         } else if (typeof rawId === "string") {
    //             productId = parseInt(rawId.split(",")[0]);
    //         } else {
    //             productId = rawId;
    //         }

    //         const product = this.pos.db.get_product_by_id(productId);
    //         console.log("📦 Product from POS DB:", product);

    //         if (!product) {
    //             console.error("❌ Product not found in POS DB:", productId, modifier);
    //             return;
    //         }

    //         const modifierLine = order.add_product(product, {
    //             price: modifier.price,
    //             quantity: modifier.qty,
    //         });

    //         if (modifierLine) {
    //             modifierLine.modifier_parent_id = parentOrderline.uid;
    //             console.log("✅ Modifier added:", product.display_name, "→ parent line", parentOrderline.uid);
    //         }
    //     });




    //     this.confirm();
    // }

    // async onConfirm() {
    //     const order = this.pos.get_order();
    //     const parentOrderline = this.parentOrderLine;

    //     if (!order || !parentOrderline) {
    //         console.error("❌ No active order or parent orderline.");
    //         return;
    //     }

    //     this.selectedModifiers.forEach((modifier) => {
    //         let productId = modifier.product_id;

    //         if (Array.isArray(productId)) {
    //             productId = productId[0];
    //         } else if (typeof productId === "object" && productId !== null && productId.hasOwnProperty(0)) {
    //             productId = productId[0];
    //         } else if (typeof productId === "string") {
    //             productId = parseInt(productId.split(",")[0]);
    //         }

    //         const product = this.pos.db.get_product_by_id(productId);

    //         if (!product) {
    //             console.error("❌ Product not found in POS DB:", productId);
    //             return;
    //         }

    //         const modifierLine = order.add_product(product, {
    //             price: modifier.price,
    //             quantity: modifier.qty,
    //         });

    //         if (modifierLine) {
    //             modifierLine.modifier_parent_id = parentOrderline.uid;
    //             console.log("✅ Set modifier_parent_id:", modifierLine.modifier_parent_id);
    //         }
    //     });

    //     this.confirm();
    // }

        async onConfirm() {
        const order = this.pos.get_order();
        const parentOrderline = this.parentOrderLine;

        if (!order || !parentOrderline) {
            console.error("❌ No active order or parent orderline.");
            return;
        }

        for (const modifier of this.selectedModifiers) {
            let productId = modifier.id;

            // Extract product ID safely
            if (Array.isArray(productId)) {
                productId = productId[0];
            } else if (typeof productId === "string") {
                productId = parseInt(productId.split(",")[0]);
            }

            const product = this.pos.db.get_product_by_id(productId);

            if (!product) {
                console.error("❌ Product not found in POS DB:", productId);
                continue;
            }

            const price = modifier.price ?? product.price;
            const quantity = modifier.qty ?? 1;

            const modifierLine = order.add_product(product, {
                price: price,
                quantity: quantity,
            });

            if (modifierLine) {
                modifierLine.modifier_parent_id = parentOrderline.uid;
                console.log(`✅ Modifier added: ${product.display_name} (qty: ${quantity}) → parent: ${parentOrderline.uid}`);
            }
        }

        this.confirm();
    }





    onCancel() {
        this.cancel();
    }
}

registry.category("popups").add("ModifierTablePopup", ModifierTablePopup);
