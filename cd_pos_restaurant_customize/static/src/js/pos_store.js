/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { PosStore } from "@point_of_sale/app/store/pos_store";

patch(PosStore.prototype, {
    async _processData(loadedData) {
        await super._processData(...arguments);
        console.log("Loaded data in PosStore _processData:", loadedData);
        
        this.saleOrderTypes = loadedData["sale.order.type"] || [];
        
       console.log("Assigned saleOrderTypes in PosStore:", this.saleOrderTypes);
    },
});



