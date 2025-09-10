/** @odoo-module */

import { patch } from "@web/core/utils/patch";
import { ProductCard } from "@point_of_sale/app/generic_components/product_card/product_card";
import { ProductsWidget } from "@point_of_sale/app/screens/product_screen/product_list/product_list";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { ProductInfoPopup } from "@point_of_sale/app/screens/product_screen/product_info_popup/product_info_popup";

patch(ProductCard.prototype, {
    setup() {
        super.setup();
        this.pos = usePos();
    },
    get productInfoEnabled() {
        return !(this.pos.config?.pos_hide_product_info);
    },
    get infoClickHandler() {
        return this.productInfoEnabled ? this.props.onProductInfoClick : () => {};
    },
});

patch(ProductsWidget.prototype, {
    setup() {
        super.setup(...arguments);
        this.pos = usePos();
    },
    async onProductInfoClick(product) {
        if (this.pos.config?.pos_hide_product_info) {
            return; // hide popup if config is enabled
        }
        const info = await this.pos.getProductInfo(product, 1);
        this.popup.add(ProductInfoPopup, { info, product });
    },
});

// import { patch } from "@web/core/utils/patch";
// import { ProductCard } from "@point_of_sale/app/generic_components/product_card/product_card";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { ProductsWidget } from "@point_of_sale/app/screens/product_screen/product_list/product_list";
// patch(ProductCard.prototype, {
//     setup() {
//         super.setup();
//         this.pos = usePos();
//         console.log("this pos",this.pos)
//         // if (this.pos.config && this.pos.config.pos_hide_product_info) {
//         //     this.props.productInfo = false;
//         //     this.props.onProductInfoClick =false;
//         // }
//         if (this.pos.config && this.pos.config.pos_hide_product_info) {
//             // Override props via local state
//             this.productInfo = false;
//             this.onProductInfoClick = () => {}; // disable click
//         } else {
//             this.productInfo = this.props.productInfo;
//             this.onProductInfoClick = this.props.onProductInfoClick;
//         }
//     },
// });



// patch(ProductsWidget.prototype, {
//     setup() {
//         super.setup(...arguments);
//         this.pos = usePos();
//         console.log("POS Config inside ProductCard:", this.pos);
//     },
//      async onProductInfoClick(product) {
//         const info = await this.pos.getProductInfo(product, 1);
//         this.popup.add(ProductInfoPopup, { info: info, product: product });
//     }
// });

