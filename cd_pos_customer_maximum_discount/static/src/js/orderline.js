/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { Orderline } from "@point_of_sale/app/generic_components/orderline/orderline";
import { _t } from "@web/core/l10n/translation";


// Patch the Orderline class
patch(Orderline, {
    // Overriding the `mounted` lifecycle method to add custom logic
    async mounted() {
        // Call the original `mounted` method
        await this._super(...arguments);

        // Log the discount for each order line when the component is mounted
        if (this.line.discount) {
            console.log(`Orderline discount: ${this.line.discount}`);
        } else {
            console.log("No discount applied to this orderline.");
        }

        // Example: Log the discount percentage if unit price and price exist
        if (this.line.unitPrice && this.line.price) {
            const unitPrice = parseFloat(this.line.unitPrice);
            const price = parseFloat(this.line.price);
            const discountPercent = ((unitPrice - price) / unitPrice) * 100;
            console.log(`Discount Percentage: ${discountPercent.toFixed(2)}%`);
        }
    },
});
