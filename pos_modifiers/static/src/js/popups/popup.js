/** @odoo-module */

import { patch } from "@web/core/utils/patch";
import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { MyCustomPopup } from "./my_custom_popup"; // Your popup file path

patch(ProductScreen.prototype, {
    async onClickProduct(event) {
        const product = event.detail.product;

        const { confirmed, payload } = await this.popup.add(MyCustomPopup, {
            title: "Configure Product",
            product: product,
        });

        if (confirmed) {
            // You can now use payload from the popup to add the product with custom data
            this.currentOrder.add_product(product, {
                quantity: 1,
                ...payload,
            });
        }
    },
});

