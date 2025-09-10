/** @odoo-module */

import { patch } from "@web/core/utils/patch";
import { ActionpadWidget } from "@point_of_sale/app/screens/product_screen/action_pad/action_pad";
import { KitchenReceipt } from "./KitchenReceipt"; // Replace with your correct path
import { useService } from "@web/core/utils/hooks";

// Patch ActionpadWidget to customize submitOrder and add receipt printing
patch(ActionpadWidget.prototype, {
    setup() {
        super.setup();
        this.printer = useService("printer");
    },



    async submitOrder() {
        if (!this.clicked) {
            this.clicked = true;
            try {
                // 🔹 Build receipt data
                const order = this.currentOrder;
                const orderlinesArray = order.get_orderlines().map((line, index) => ({
                    id: line.cid || index,
                    name: line.product.display_name,
                    arabicName: line.product?.arabic_name || "",
                    qty: line.get_quantity(),
                    note: line.get_note?.() || "",
                }));

                const kitchenData = {
                    date: new Date().toLocaleString(),
                    name: order.name,
                    floor: order.table?.floor?.name || "",
                    table: order.table?.name || "",
                    orderlines: orderlinesArray,
                };

                // 🔸 Print using QZ Tray
                await this.printer.print(
                    KitchenReceipt,
                    { data: kitchenData },
                    { webPrintFallback: true }
                );

                // 🔸 Proceed with original order sending logic
                await this.pos.sendOrderInPreparationUpdateLastChange(order);
            } finally {
                this.clicked = false;
            }
        }
    },

});
