/** @odoo-module **/

import { AbstractAwaitablePopup } from "@point_of_sale/app/popup/abstract_awaitable_popup";
import { registry } from "@web/core/registry";

export class ProductPreviewPopup extends AbstractAwaitablePopup {
    static template = "pos_custom.ProductPreviewPopup";

    setup() {
        super.setup();
        this.product = this.props.product;
    }

    async confirmSelection() {
        this.confirm({ product: this.product });
    }
}

registry.category("popups").add("ProductPreviewPopup", ProductPreviewPopup);
