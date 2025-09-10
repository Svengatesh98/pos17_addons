/** @odoo-module **/

import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { patch } from "@web/core/utils/patch";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { useState } from "@odoo/owl";

patch(ProductScreen.prototype, {
    setup() {
        super.setup(...arguments);
        this.pos = usePos();
        this.state = useState({ selectedSaleType: null });

        const currentPosConfigId = this.pos.config.id;

        // Filter sale types allowed for this POS config
        this.saleTypes = (this.pos.saleOrderTypes || []).filter(
            (type) => type.pos_config_ids && type.pos_config_ids.includes(currentPosConfigId)
        );

        // Get current order and its selected sale type
        const order = this.pos.get_order();
        if (order) {
            const saleType = order.getSaleType?.();
            this.state.selectedSaleType = saleType;
            console.log("Current Sale Type:", saleType);
        } else {
            console.warn("No current order found.");
        }

        console.log("Filtered saleTypes:", this.saleTypes);
    },
});

