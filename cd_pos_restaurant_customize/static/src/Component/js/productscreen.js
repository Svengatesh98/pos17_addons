
     /** @odoo-module **/

    //  import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
    //  import { patch } from "@web/core/utils/patch";

    //  patch(ProductScreen.prototype, {
    //      setup() {
    //          super.setup();
    //          console.log("ProductScreen loaded", this.pos.custom_data, this.pos.get_order());
    //      },

         
    //  });
    

    /** @odoo-module **/

import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { patch } from "@web/core/utils/patch";

patch(ProductScreen.prototype, {
    setup() {
        super.setup();
        const order = this.pos.get_order();
        const saleTypeId = order.get_sale_order_type_id();
        const saleType = this.pos.get_sale_order_type_record?.(saleTypeId);

        console.log("🛒 ProductScreen loaded with Sale Type:");
        console.log("👉 sale_order_type_id:", saleTypeId);
        console.log("👉 sale_order_type:", saleType);
    }
});
