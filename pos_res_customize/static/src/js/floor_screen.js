/** @odoo-module **/


// import { FloorScreen } from "@pos_restaurant/app/floor_screen/floor_screen";
// import { patch } from "@web/core/utils/patch";
// import { onMounted } from "@odoo/owl";
// import { SaleTypePopup } from "./sale_type_popup";
// import { useService } from "@web/core/utils/hooks";

// console.log("The FloorScreen is being patched");

// patch(FloorScreen.prototype, {
//     setup() {
//         super.setup(...arguments);

//         // Inject the service
//         this.saleTypeService = useService("saleTypeService");

//         onMounted(() => {
//             this.pos.openCashControl();

//             this.floorMapRef.el.style.background = this.state.floorBackground;

//             if (!this.pos.isEditMode && this.pos.floors.length > 0) {
//                 this.addFloorRef.el.style.display = "none";
//             } else {
//                 this.addFloorRef.el.style.display = "initial";
//             }

//             this.state.floorMapScrollTop = this.floorMapRef.el.getBoundingClientRect().top;

//             if (!this.pos.hasChosenSaleType) {
//                 this.pos.hasChosenSaleType = true;
//                 // 👉 Show popup only once
//             } if (!this.pos.get_order()) {
//                 this.pos.add_new_order();
//             }
//             this.showSaleTypePopup();

//         });
//     },

//     async showSaleTypePopup() {
//         const { confirmed, payload } = await this.popup.add(SaleTypePopup, {
//             title: "Select Sale Type",
//             cancelText: "Cancel",
//             saleTypes: this.pos.saleOrderTypes || [],
//         });

//         if (confirmed && payload) {
//             const order = this.pos.get_order() || this.pos.add_new_order();
//             order.setSaleType?.(payload);

//             // ✅ Save selected sale type to service
//             this.saleTypeService.setSelectedSaleType(payload);
//             console.log('this.saleTypeService.setSelectedSaleType(payload);',this.saleTypeService.setSelectedSaleType(payload));

//             // ✅ Go directly to ProductScreen if not using table selection
//             if (!payload.show_select_table_btn) {
//                 this.pos.showScreen("ProductScreen");
//             }

//             console.log("✅ Selected sale type:", payload);
//         }
//     },
// });
import { FloorScreen } from "@pos_restaurant/app/floor_screen/floor_screen";
import { patch } from "@web/core/utils/patch";
import { onMounted } from "@odoo/owl";
import { SaleTypePopup } from "./sale_type_popup";

patch(FloorScreen.prototype, {
    setup() {
        super.setup(...arguments);

        onMounted(() => {
            this.floorMapRef.el.style.background = this.state.floorBackground;

            if (!this.pos.isEditMode && this.pos.floors.length > 0) {
                this.addFloorRef.el.style.display = "none";
            } else {
                this.addFloorRef.el.style.display = "initial";
            }

            this.state.floorMapScrollTop = this.floorMapRef.el.getBoundingClientRect().top;

            // Show popup only once per session
            if (!this.pos.hasChosenSaleType) {
                this.pos.hasChosenSaleType = true;

                if (!this.pos.get_order()) {
                    this.pos.add_new_order();
                }

                this.showSaleTypePopup();
            }
        });
    },

    async showSaleTypePopup() {
        const { confirmed, payload } = await this.popup.add(SaleTypePopup, {
            title: "Select Sale Type",
            cancelText: "Cancel",
            saleTypes: this.pos.saleOrderTypes || [],
        });

        if (confirmed && payload) {
            const saleType = payload;

            // Always save sale type to current order
            const order = this.pos.get_order();
            if (order) {
                // Use setSaleType method you patched in Order model
                order.setSaleType(saleType);
            }

            console.log("✅ Sale type saved to order:", saleType);

            // Switch to ProductScreen ONLY if table selection button is NOT shown
            if (!saleType.show_select_table_btn) {
                this.pos.showScreen("ProductScreen");
            } else {
                // If table selection is required, keep FloorScreen open
                console.log("ℹ️ Sale type requires table selection, staying on FloorScreen.");
            }
        } else {
            console.log("⚠️ Sale type selection cancelled.");
        }
    },
});



// import { FloorScreen } from "@pos_restaurant/app/floor_screen/floor_screen";
// import { patch } from "@web/core/utils/patch";
// import { onMounted } from "@odoo/owl";
// import { SaleTypePopup } from "./sale_type_popup";
// import { useService } from "@web/core/utils/hooks";
// console.log("The FloorScreen is being patched");

// patch(FloorScreen.prototype, {
//     setup() {
//         super.setup(...arguments);

//         onMounted(() => {
//             // this.pos.openCashControl();

//             this.floorMapRef.el.style.background = this.state.floorBackground;

//             if (!this.pos.isEditMode && this.pos.floors.length > 0) {
//                 this.addFloorRef.el.style.display = "none";
//             } else {
//                 this.addFloorRef.el.style.display = "initial";
//             }

//             this.state.floorMapScrollTop = this.floorMapRef.el.getBoundingClientRect().top;

//             // 👉 Show popup only on first mount (and not again after choosing)
//             if (!this.pos.hasChosenSaleType) {
//                 this.pos.hasChosenSaleType = true; // prevent multiple popups

//             }
//             if (!this.pos.get_order()) {
//                 this.pos.add_new_order();
               
//             }
//             this.showSaleTypePopup();

//         });
//     },

//     async showSaleTypePopup() {
//         const { confirmed, payload } = await this.popup.add(SaleTypePopup, {
//             title: "Select Sale Type",
//             cancelText: "Cancel",
//             saleTypes: this.pos.saleOrderTypes || [],
//         });

//         if (confirmed && payload) {
//             const saleType = payload;

//             // Save selected sale type to order
//             const order = this.pos.get_order();
//             order.setSaleType?.(saleType); // optional chaining in case not defined


//             // 👇 Only switch screens if different
//             if (!saleType.show_select_table_btn) {
//                 this.pos.showScreen("ProductScreen");
//             }
            
//         }
//         if (confirmed) {
//             this.pos.get_order().setSaleType(payload);
//               console.log("Selected sale type:", this.pos.get_order().setSaleType(payload));
//         }

//         // if (confirmed) {
//         //     console.log("Selected sale type:", payload);
//         // }
//     },
// });

// import { FloorScreen } from "@pos_restaurant/app/floor_screen/floor_screen";
// import { patch } from "@web/core/utils/patch";
// import { onMounted } from "@odoo/owl";
// import {SaleTypePopup} from "./sale_type_popup"

// console.log("The FloorScreen is being patched");

// patch(FloorScreen.prototype, {
//     setup() {
//         super.setup(...arguments);

//         // Correct usage of onMounted
//         onMounted(() => {
//             // Open cash control
//             this.pos.openCashControl();

//             // Set floor background
//             this.floorMapRef.el.style.background = this.state.floorBackground;

//             // Toggle Add Floor button visibility
//             if (!this.pos.isEditMode && this.pos.floors.length > 0) {
//                 this.addFloorRef.el.style.display = "none";
//             } else {
//                 this.addFloorRef.el.style.display = "initial";
//             }

//             // Set scroll position
//             this.state.floorMapScrollTop = this.floorMapRef.el.getBoundingClientRect().top;

//             // 👉 Call your custom popup
//             this.showSaleTypePopup();  // Make sure this method exists on FloorScreen
//         });
//     },

//     // ✅ Define the method that shows your custom popup
//       async showSaleTypePopup() {
//         const { confirmed, payload } = await  this.popup.add(SaleTypePopup, {
//             title: "Select Sale Type",
//             cancelText: "Cancel",
//         });

//         if (confirmed) {
//             console.log("Selected sale type:", payload);
//         }
//     },
// });
