/** @odoo-module **/

import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { registry } from "@web/core/registry";
import { useBus } from "@web/core/utils/hooks";
import { Component, useRef, onMounted } from "@odoo/owl";

export class ProductScreenExtension extends ProductScreen {
    static template = "point_of_sale.ProductScreen";
    static components = { ...ProductScreen.components };

    setup() {
        super.setup();
        this.selectSaleTypeRef = useRef("select-sale-type");
        useBus(this.env.posbus, "update-sale-type", this.updateSaleTypeDisplay);
        onMounted(this.onMounted);
    }

    onMounted() {
        super.onMounted();
        const order = this.pos.get_order();
        if (order && order.get_sale_order_type_id()) {
            const saleType = this.pos.sale_type.find((x) => x.id === order.get_sale_order_type_id());
            if (saleType) {
                this.updateSaleTypeDisplay({ detail: { id: saleType.id, name: saleType.name, iconImageUrl: saleType.icon_image ? `/web/image/sale.order.type/${saleType.id}/icon_image` : null } });
            }
        }
    }

    updateSaleTypeDisplay({ detail }) {
        if (this.selectSaleTypeRef.el) {
            const { name, iconImageUrl } = detail;
            let content = `<div class="sale-type-image-name"><span class="sale-type-name">${name}</span></div>`;
            if (iconImageUrl) {
                content = `<div class="sale-type-image-name"><img src="${iconImageUrl}" alt="${name} icon" class="sale-type-icon"/><span class="sale-type-name">${name}</span></div>`;
            }
            this.selectSaleTypeRef.el.innerHTML = content;
            this.selectSaleTypeRef.el.closest(".control-button").classList.add("highlight");
        }
    }
}

registry.category("pos_screens").remove("ProductScreen");
registry.category("pos_screens").add("ProductScreen", ProductScreenExtension);