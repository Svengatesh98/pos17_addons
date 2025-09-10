/** @odoo-module **/
import { patch } from "@web/core/utils/patch";
import { PosStore } from "@point_of_sale/app/store/pos_store";
patch(PosStore.prototype, {
    async _processData(loadedData) {
        await super._processData(...arguments);

        // this.product_templates_by_id = {};
        // for (const tmpl of loadedData["product.template"] || []) {
        //     this.product_templates_by_id[tmpl.id] = tmpl;
        // }

        // const attribute = loadedData['pos.modifier'];
        // console.log('[PizzaModifiers attribute] modifierAlwaysSeparate:', attribute);

        // const attvalue = loadedData["pos.modifier.line"];
        // console.log('[PizzaModifiers attvalue] modifierAlwaysSeparate:', attvalue);


        // const productdata = loadedData['product.product'] || [];
        // console.log('[PizzaModifiers productdata] modifierAlwaysSeparate:', productdata);


        const producttemplatedata = loadedData["product.template"] || [];
        console.log("[producttemplatedata] product.template:", producttemplatedata);
        for (const tmpl of producttemplatedata) {
        //     // ✅ Store for lookup later
        //     this.product_templates_by_id[tmpl.id] = tmpl;
            console.log(`🔹 Template ID: ${tmpl.id},Modifier ID ${tmpl.modifier_ids[0]} Name: ${tmpl.name}`);
        }







    }
});