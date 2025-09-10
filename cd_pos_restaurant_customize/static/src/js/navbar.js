/** @odoo-module */

import { Navbar } from "@point_of_sale/app/navbar/navbar";
import { patch } from "@web/core/utils/patch";

patch(Navbar.prototype, {
    
    showBackButton() {
        // Hide the back button when selectedOrderTypeTable is false
        if (this.pos.selectedOrderTypeTable === false) {
            return false;
        }

        return super.showBackButton(...arguments) ||
            (this.pos.showBackButton() && this.pos.config.module_pos_restaurant);
    },
});
