/** @odoo-module **/

import { Navbar } from "@point_of_sale/app/navbar/navbar";
import { patch } from "@web/core/utils/patch";

patch(Navbar.prototype, {


    onCustomFeatureClick() {
        // ✅ Make sure an order exists
        if (!this.pos.get_order()) {
            this.pos.add_new_order();
        }
        // Navigate to the Product Screen using pos.chrome
        this.pos.showScreen("ProductScreen");
    },
});

// import { AbstractScreen } from "@point_of_sale/app/screens/abstract_screen";

// patch(AbstractScreen.prototype, {
//     showBackButton() {
//         if (this.pos.config.pos_res_floorscreen_hide) {
//             return false;
//         }
//         return super.showBackButton(...arguments);
//     },
// });


// import { TicketScreen } from "@point_of_sale/app/screens/ticket_screen/ticket_screen";
// import { patch } from "@web/core/utils/patch";

// patch(TicketScreen.prototype, {
//     // Override the closeTicketScreen method
//     closeTicketScreen() {
//         // Call original method (if needed, optional)
//         if (super.closeTicketScreen) {
//             super.closeTicketScreen(...arguments);
//         }

//         // Then navigate to the ProductScreen
//         this.pos.showScreen("ProductScreen");
//     },
// });
