/** @odoo-module **/
import { patch } from "@web/core/utils/patch";
import { Order } from "@point_of_sale/app/store/models";
import { Orderline } from "@point_of_sale/app/store/models";
import { PosStore } from "@point_of_sale/app/store/pos_store";
patch(PosStore.prototype, {
        async _processData(loadedData) {
        await super._processData(...arguments);

        const product_productdata = loadedData["product.product"] || [];
        console.log("product_productdata :", product_productdata);

       


    },
});

// patch(Orderline.prototype, {
//  get_display_name_with_arabic() {
//     const arabic = this.product?.arabic_name || '';
//     const english = this.product.display_name || '';
//     const result = arabic;
//     console.log('Arabic display name:', result);
//     return result;
// }
// });


patch(Order.prototype, {
    export_for_printing() {
        const result = super.export_for_printing(...arguments);
        result.orderlines = result.orderlines.map((line, index) => {
            const realLine = this.get_orderlines()[index];
            return {
                ...line,
                product_id: realLine.product?.id,
                product_name:realLine.product?.name,
                arabicName: realLine.product?.arabic_name,
            };
        });
         console.log("▶ export_for_printing (with arabic name & product_id):", result.orderlines);
        return result;
    },
});


