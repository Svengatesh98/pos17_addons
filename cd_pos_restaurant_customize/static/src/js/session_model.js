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

      add_new_order(...args) {
        const order = super.add_new_order(...args);
        if (this.selectedOrderTypeId) {
            order.set_sale_order_type_id(this.selectedOrderTypeId);
            order.set_sale_order_type_name(this.selectedOrderTypeName);
        }
        return order;
    }
});


