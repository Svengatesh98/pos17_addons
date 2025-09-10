/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { ReceiptScreen } from "@point_of_sale/app/screens/receipt_screen/receipt_screen";


patch(ReceiptScreen.prototype, {
    // Dynamically decide the next screen after order completion
    get nextScreen() {
        if (this.pos.config.pos_res_floorscreen_hide) {
            return { name: "ProductScreen" };
        } else {
            const table = this.pos.table;
            return {
                name: "FloorScreen",
                props: { floor: table ? table.floor : null },
            };
        }
    },

    // Ensure new order is always clean and editable after ReceiptScreen
    orderDone() {
        const currentOrder = this.currentOrder;

        if (currentOrder?.finalized) {
            this.pos.removeOrder(currentOrder);
        }

        const newOrder = this.pos.add_new_order();
        this.pos.set_order(newOrder);
        this.pos.resetProductScreenSearch();

        const { name, props } = this.nextScreen;
        this.pos.showScreen(name, props);
    },

    // Prevent resuming finalized order unless multiple exist
    isResumeVisible() {
        return this.pos.get_order_list().length > 1;
    },
});





// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { useService } from "@web/core/utils/hooks";
// import { ReceiptScreen } from "@point_of_sale/app/screens/receipt_screen/receipt_screen";
// import { registry } from "@web/core/registry";


// export class CustomReceiptScreen extends ReceiptScreen {
//     static template = "point_of_sale.ReceiptScreen";

//     setup() {
//         super.setup();
//         this.pos = usePos();
//         this.popup = useService("popup");
//     }

//     // async orderDone() {
//     //     // Show SessionStartDialog using the popup service
//     //  await this.pos.showScreen("ProductScreen");
//     // }
//     async orderDone() {
//         const currentOrder = this.pos.get_order();

//         // Remove the finalized order from memory
//         if (currentOrder && currentOrder.finalized) {
//             this.pos.removeOrder(currentOrder);
//         }

//         // Create a new order and set it
//         const newOrder = this.pos.add_new_order();
//         this.pos.set_order(newOrder);

//         // Show Product Screen or FloorScreen based on config
//         if (this.pos.config.pos_res_floorscreen_hide) {
//             this.pos.showScreen("ProductScreen");
//         } else {
//             this.pos.showScreen("FloorScreen");
//         }
//     }

// }

// // Remove the default ReceiptScreen and add the custom one
// registry.category("pos_screens").add("ReceiptScreen", CustomReceiptScreen, { force: true });