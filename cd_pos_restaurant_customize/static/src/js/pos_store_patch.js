/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { PosStore } from "@point_of_sale/app/store/pos_store";

patch(PosStore.prototype, {
    async setup() {
        this.orderToTransfer = null;
        this.transferredOrdersSet = new Set();
        this.isEditMode = false;
        await super.setup(...arguments);

        this.floorPlanStyle =
            localStorage.getItem("floorPlanStyle") || (this.ui.isSmall ? "kanban" : "default");

        if (this.config.module_pos_restaurant) {
            this.setActivityListeners();
            // ⬇️ Set SessionStartDialog as the initial screen
            this.showScreen("SessionStartDialog");
        }

        this.currentFloor = this.floors?.length > 0 ? this.floors[0] : null;
    },
});

// import { FloorScreen } from "@pos_restaurant/app/floor_screen/floor_screen";
// import { registry } from "@web/core/registry";


// class PatchedFloorScreen extends FloorScreen {
//     setup() {
//         super.setup();
//         if (!window.__session_dialog_shown__) {
//             window.__session_dialog_shown__ = true;

//             // Delay to ensure the screen manager is ready
//             setTimeout(() => {
//                 this.pos.showScreen("SessionStartDialog");
//             }, 0);
//         }
//     }
// }

// registry.category("pos_screens").add("FloorScreen", PatchedFloorScreen, { force: true });


