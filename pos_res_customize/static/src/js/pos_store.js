/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { PosStore } from "@point_of_sale/app/store/pos_store";


patch(PosStore.prototype, {
  

    async _processData(loadedData) {
        await super._processData(...arguments);

        // Store loaded sale order types for later use
        this.saleOrderTypes = loadedData["sale.order.type"] || [];

        console.log("Sale Order Types Loaded:", this.saleOrderTypes);
    },
});

