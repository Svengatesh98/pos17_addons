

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
    // showBackButton() {
    //     if (this.mainScreen.component === 'SomeComponent') {
    //         return false;
    //     }
    //     return false;
    // }


    
     showBackButton() {
       // return (
        //     // super.showBackButton(...arguments) ||
        //     // this.mainScreen.component === TipScreen ||""
        //     // (this.mainScreen.component === ProductScreen && this.config.module_pos_restaurant)
        // );
    },
});
// import { patch } from "@web/core/utils/patch";
// import { PosStore } from "@point_of_sale/app/store/pos_store";

// //import { FloorScreen } from "@pos_restaurant/app/floor_screen/floor_screen";

// patch(PosStore.prototype, {
//     async _processData(loadedData) {
//         await super._processData(...arguments);
   
//             console.log("Loaded data in PosStore _processData:", loadedData);

//             this.saleOrderTypes = loadedData["pos.config"];

//             console.log("Assigned saleOrderTypes in PosStore:", this.saleOrderTypes);
        
//     },
//  });


// import { PosStore } from "@point_of_sale/app/store/pos_store";
// import { patch } from "@web/core/utils/patch";

// patch(PosStore.prototype, {
//     async _processData(loadedData) {
//         await super._processData(...arguments);

//         // Check if pos.config was loaded and contains the field
//         const configList = loadedData['pos.config'];
//         if (Array.isArray(configList) && configList.length > 0) {
//             const config = configList[0];
//             this.config.pos_res_floorscreen_hide = config.pos_res_floorscreen_hide;
//         }
//     },

//     async afterLoad() {
//         await super.afterLoad();

//         if (this.config?.pos_res_floorscreen_hide) {
//             this.showScreen("ProductScreen");
//         }
//     },
// });

// // patch(PosStore.prototype, {
//     async afterLoadServerData() {
//         await this._super();  // Make sure base behavior is preserved
// console.log('helllllllllllllllllllllllllllllllllllll')
//         if (this.config?.pos_res_floorscreen_hide) {
//             // If an order isn't yet initialized, wait until it is
//             if (!this.get_order()) {
//                 this.add_new_order();
//             }
//             this.showScreen("ProductScreen");
//         }
//     },
// });


// patch(PosStore.prototype, {
//     async afterLoadServerData() {
//         await this._super();

//         // Only switch if config says so and order is ready
//         if (this.config?.pos_res_floorscreen_hide && this.get_order()) {
//             this.showScreen("ProductScreen");
//         }
//     },
// });
// patch(PosStore.prototype, {
//     async setup() {
//         this.orderToTransfer = null;
//         this.transferredOrdersSet = new Set();
//         this.isEditMode = false;

//         await super.setup(...arguments);

//         this.floorPlanStyle =
//             localStorage.getItem("floorPlanStyle") || (this.ui.isSmall ? "kanban" : "default");

//         this.currentFloor = this.floors?.length > 0 ? this.floors[0] : null;

//         if (this.config.module_pos_restaurant) {
//             this.setActivityListeners();

//             // 🔐 Use setTimeout to ensure the screen switch happens after full UI setup
//             setTimeout(() => {
//                 if (this.config.pos_res_floorscreen_hide) {
//                     this.showScreen("ProductScreen"); // Skip Floor
//                 } else {
//                     this.showScreen("FloorScreen", { floor: this.table?.floor || null }); // Normal behavior
//                 }
//             });
//         }
//     },
// });

// patch(FloorScreen.prototype, {
//     setup() {
//         super.setup();

//         // Wait for screen to fully mount, then redirect if needed
//         setTimeout(() => {
//             if (this.pos.config.pos_res_floorscreen_hide) {
//                 this.showScreen("ProductScreen");
//             }
//         }, 0);
//     },
// });


// import { patch } from "@web/core/utils/patch";
// import { PosStore } from "@point_of_sale/app/store/pos_store";

// patch(PosStore.prototype, {
//     async setup() {
//         this.orderToTransfer = null;
//         this.transferredOrdersSet = new Set();
//         this.isEditMode = false;

//         await super.setup(...arguments);

//         this.floorPlanStyle =
//             localStorage.getItem("floorPlanStyle") || (this.ui.isSmall ? "kanban" : "default");

//         this.currentFloor = this.floors?.length > 0 ? this.floors[0] : null;

//         if (this.config.module_pos_restaurant) {
//             this.setActivityListeners();

//             // 🔐 Use setTimeout to ensure the screen switch happens after full UI setup
//             setTimeout(() => {
//                 if (this.config.pos_res_floorscreen_hide) {
//                     this.showScreen("ProductScreen"); // Skip Floor
//                 } else {
//                     this.showScreen("FloorScreen", { floor: this.table?.floor || null }); // Normal behavior
//                 }
//             });
//         }
//     },
// });


// import { patch } from "@web/core/utils/patch";
// import { PosStore } from "@point_of_sale/app/store/pos_store";





// patch(PosStore.prototype, {
//     async setup() {
//         this.orderToTransfer = null;
//         this.transferredOrdersSet = new Set();
//         this.isEditMode = false;

//         await super.setup(...arguments);

//         this.floorPlanStyle =
//             localStorage.getItem("floorPlanStyle") || (this.ui.isSmall ? "kanban" : "default");

//         if (this.config.module_pos_restaurant) {
//             this.setActivityListeners();
//             if (this.config. pos_res_floorscreen_hide) {
//                 this.showScreen("ProductScreen"); // ✅ Skip floor if true
//             } else {
//                 this.showScreen("FloorScreen", { floor: this.table?.floor || null }); // ✅ Default behavior
//             }
//         }

//         this.currentFloor = this.floors?.length > 0 ? this.floors[0] : null;
//     },
// });
