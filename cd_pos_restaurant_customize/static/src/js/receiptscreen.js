
/** @odoo-module **/

// import { Component } from "@odoo/owl";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { useService } from "@web/core/utils/hooks";
import { ReceiptScreen } from "@point_of_sale/app/screens/receipt_screen/receipt_screen";
import { registry } from "@web/core/registry";
// import { SessionStartDialog } from "@pos_customize_kanak/js/session_start_dialog";

export class CustomReceiptScreen extends ReceiptScreen {
    static template = "point_of_sale.ReceiptScreen";

    setup() {
        super.setup();
        this.pos = usePos();
        this.popup = useService("popup");
    }

    async orderDone() {
        // Show SessionStartDialog using the popup service
        window.location.reload();
     await this.pos.showScreen("SessionStartDialog");
    }
}

// Remove the default ReceiptScreen and add the custom one
registry.category("pos_screens").add("ReceiptScreen", CustomReceiptScreen, { force: true });
