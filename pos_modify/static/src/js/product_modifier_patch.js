/** @odoo-module */

import { patch } from "@web/core/utils/patch";
import { Product } from "@point_of_sale/app/store/models";
import { CrossProduct } from "./modifier_product_popup";
import { usePos } from "@point_of_sale/app/store/pos_hook";

patch(Product.prototype, {
    async getAddProductOptions() {
        const pos = usePos();

        // ✅ Ensure modifier_ids is defined and is an array
        const modifier_ids = Array.isArray(this.modifier_ids) ? this.modifier_ids : [];

        const modifierGroups = modifier_ids
            .map(id => pos.modifiers_by_id?.[id])
            .filter(Boolean);

        if (!modifierGroups.length) {
            return {};  // No modifiers available
        }

        const modifierProducts = modifierGroups.flatMap(group => {
            return group.products.map(prod => ({
                ...prod,
                modifier_name: group.name,
                parent_product_name: this.display_name,
            }));
        });

        const { confirmed, payload } = await pos.popup.add(CrossProduct, {
            title: this.display_name,
            product: modifierProducts,
            mainProduct: this,
        });

        if (confirmed && payload?.modifiers?.length) {
            return {
                selected_modifiers: payload.modifiers.map(m => pos.db.product_by_id[m.id]),
            };
        }

        return {};
    },
});
