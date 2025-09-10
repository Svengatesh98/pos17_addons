/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { PosStore } from "@point_of_sale/app/store/pos_store";

patch(PosStore.prototype, {
    async _processData(loadedData) {
        await super._processData(...arguments);

        const productModifiers = loadedData["product.modifiers"] || [];
        this.product_modifiers_by_product_tmpl = {};

        for (const mod of productModifiers) {
            const tmplId = mod.product_id[0];
            if (!this.product_modifiers_by_product_tmpl[tmplId]) {
                this.product_modifiers_by_product_tmpl[tmplId] = [];
            }
            this.product_modifiers_by_product_tmpl[tmplId].push(mod);
        }

        console.log("✅ Loaded product modifiers by template ID:", this.product_modifiers_by_product_tmpl);
    },
});
