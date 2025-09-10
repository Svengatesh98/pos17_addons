/** @odoo-module */

import { BackButton } from "@point_of_sale/app/navbar/back_button/back_button";
import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { TipScreen } from "@pos_restaurant/app/tip_screen/tip_screen";
import { patch } from "@web/core/utils/patch";

patch(BackButton.prototype, {
    get floor() {
        return this.table?.floor;
    },
    get hasTable() {
        return this.table != null;
    },
    
    // Add a getter for controlling the visibility of the Back Button
    get isVisible() {
        return this.pos.selectedOrderTypeTable !== false;  // Hide if selectedOrderTypeTable is false
    },

    /**
     * @override
     * If we have a floor screen,
     * the logic of the back button changes a bit.
     */
    async onClick() {
        if (this.pos.selectedOrderTypeTable === false) {
            return; // Skip the onClick action if the selectedOrderTypeTable is false (hide the button)
        }

        if (this.pos.mainScreen.component && this.pos.config.module_pos_restaurant && this.pos.selectedOrderTypeTable) {
            if (
                (this.pos.mainScreen.component === ProductScreen &&
                    this.pos.mobile_pane == "right") ||
                this.pos.mainScreen.component === TipScreen
            ) {
                this.pos.showScreen("FloorScreen", { floor: this.floor });
            } else {
                super.onClick(...arguments);
            }
            return;
        }
        
        super.onClick(...arguments);
    },
});


