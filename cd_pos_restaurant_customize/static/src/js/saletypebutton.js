/** @odoo-module **/
/** @odoo-module **/

import { Component, useState, onMounted } from "@odoo/owl";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { useService } from "@web/core/utils/hooks";
import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";

export class CreateButton extends Component {
    static template = "cd_pos_restaurant_customize.CreateButton";

    setup() {
        this.pos = usePos();
        this.popup = useService("popup");

        this.state = useState({
            selectedOrderTypeId: this.pos.selectedOrderTypeId || null,
            selectedOrderTypeName: this.pos.selectedOrderTypeName || null,
            selectedOrderTypeTable: this.pos.selectedOrderTypeTable || false,
        });

        onMounted(() => {
            this.interval = setInterval(() => {
                const updatedId = this.pos.selectedOrderTypeId;
                const updatedName = this.pos.selectedOrderTypeName;
                const updatedTable = this.pos.selectedOrderTypeTable;
                console.log("updatedId,updatedName,updatedTable", updatedId, updatedName, updatedTable)

                if (
                    this.state.selectedOrderTypeId !== updatedId ||
                    this.state.selectedOrderTypeName !== updatedName ||
                    this.state.selectedOrderTypeTable !== updatedTable
                ) {
                    this.state.selectedOrderTypeId = updatedId;
                    this.state.selectedOrderTypeName = updatedName;
                    this.state.selectedOrderTypeTable = updatedTable;
                }
            }, 1000);
        });
        // onWillUnmount(() => {
        //     clearInterval(this.interval);
        // });

    }

    async onClick() {
        await this.pos.showScreen("SessionStartDialog");
        this.state.selectedOrderTypeId = this.pos.selectedOrderTypeId;
        this.state.selectedOrderTypeName = this.pos.selectedOrderTypeName;
        this.state.selectedOrderTypeTable = this.pos.selectedOrderTypeTable;

        console.log("Button Clicked - Order Type ID:", this.state.selectedOrderTypeId);
        console.log("Button Clicked - Order Type Name:", this.state.selectedOrderTypeName);
        console.log("Button Clicked - Show Table Button:", this.state.selectedOrderTypeTable);

        const currentOrder = this.pos.get_order();
        if (currentOrder) {
            currentOrder.set_sale_order_type_id(this.state.selectedOrderTypeId);
            currentOrder.set_sale_order_type_name(this.state.selectedOrderTypeName);

            console.log("✅ Set on order:", currentOrder.get_sale_order_type_id(), currentOrder.get_sale_order_type_name());
        } else {
            console.warn("⚠️ Current order not available");
        }

    }

    willUnmount() {
        if (this.interval) {
            clearInterval(this.interval);
        }
    }
}

ProductScreen.addControlButton({
    component: CreateButton,
    position: ["after", "OrderlineCustomerNoteButton"],
    condition: function () {
        const pos = this.pos;

        console.log("[ProductScreen] Checking button condition...");
        console.log(" - module_pos_restaurant enabled:", pos.config.module_pos_restaurant);
        console.log(" - Selected sale order type ID:", pos.selectedOrderTypeId);
        console.log(" - Selected sale order type Name:", pos.selectedOrderTypeName);
        console.log(" - sale_order_types list:", pos.sale_order_types);

        if (!pos.config.module_pos_restaurant) {
            console.log(" - Restaurant module disabled → hide button");
            return false;
        }

        if (!pos.selectedOrderTypeId) {
            console.log(" - No selectedOrderTypeId → hide button");
            return false;
        }

        const selectedType = pos.sale_order_types?.find(
            type => String(type.id) === String(pos.selectedOrderTypeId)
        );

        if (!selectedType) {
            console.log(" - selectedType not found → show button (fallback)");
            return true;
        }

        console.log(" - selectedType found:", selectedType);

        const shouldShow = selectedType.show_select_table_btn || selectedType.name === pos.selectedOrderTypeName;

        console.log(` - show_select_table_btn: ${selectedType.show_select_table_btn}`);
        console.log(` - Type name match: ${selectedType.name === pos.selectedOrderTypeName}`);
        console.log(` - Final decision: ${shouldShow ? "Show Button" : "Hide Button"}`);

        return shouldShow;
    },
});


// import { Component, useState, onMounted } from "@odoo/owl";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { useService } from "@web/core/utils/hooks";
// import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";

// export class CreateButton extends Component {
//     static template = "cd_pos_restaurant_customize.CreateButton";

//     setup() {
//         this.pos = usePos();
//         this.popup = useService("popup");

//         // Create a reactive state
//         // 
//         //   this.pos.selectedOrderTypeId = orderType.id; for the selected order type name
//         this.state = useState({
//             selectedOrderTypeId:this.pos.selectedOrderTypeId ,
//             selectedOrderTypeName: this.pos.selectedOrderTypeName || null,
//             selectedOrderTypeTable: this.pos.selectedOrderTypeTable || false,
//         });

//         onMounted(() => {
//             const currentConfigId = this.pos.pos_session.config_id[0];
//             console.log('currentConfigId',currentConfigId)

//             this.interval = setInterval(() => {
//                 if (this.state.selectedOrderTypeName !== this.pos.selectedOrderTypeName ||
//                     this.state.selectedOrderTypeTable !== this.pos.selectedOrderTypeTable) {
//                     this.state.selectedOrderTypeName = this.pos.selectedOrderTypeName;
//                     this.state.selectedOrderTypeTable = this.pos.selectedOrderTypeTable;
//                 }
//             }, 500);

//         });
//         //     this.state = useState({
//         //         selectedOrderTypeName: this.pos.selectedOrderTypeName || null,
//         //     });

//         //     // Optional: Keep checking the selectedOrderTypeName and update
//         //     onMounted(() => {
//         //         this.interval = setInterval(() => {
//         //             if (this.state.selectedOrderTypeName !== this.pos.selectedOrderTypeName) {
//         //                 this.state.selectedOrderTypeName = this.pos.selectedOrderTypeName;
//         //             }
//         //         }, 500);
//         //     });
//         //     this.pos.selectedOrderTypeName = orderType.name;
//         // this.pos.selectedOrderTypeTable = orderType.show_select_table_btn;


//     }

//     async onClick() {
//         await this.pos.showScreen("SessionStartDialog");

//         // After dialog, update local state with selected name
//         this.state.selectedOrderTypeId = this.pos.selectedOrderTypeId;
//         this.state.selectedOrderTypeName = this.pos.selectedOrderTypeName;
//         console.log("id:",this.state.selectedOrderTypeId ,"","name:",this.state.selectedOrderTypeName )
//     }

//     willUnmount() {
//         if (this.interval) {
//             clearInterval(this.interval);
//         }
//     }
// }

// ProductScreen.addControlButton({
//     component: CreateButton,
//     position: ["after", "OrderlineCustomerNoteButton"],
//       condition: function () {
//         return this.pos.config.module_pos_restaurant;
//     },
// });



// import { Component } from "@odoo/owl";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { useService } from "@web/core/utils/hooks";
// import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
// // import { SessionStartDialog } from "@pos_customize_kanak/js/session_start_dialog"; 


// export class CreateButton extends Component {
//     static template = "pos_customize_kanak.CreateButton";

//     setup() {
//         this.pos = usePos();
//         this.popup = useService("popup");  
//     }
//      static props = {
//         selectedOrderTypeName: String,
//     };

//     async onClick() {
//         await this.pos.showScreen("SessionStartDialog");
//     }
// }

// ProductScreen.addControlButton({
//     component: CreateButton,
//     position: ["after", "OrderlineCustomerNoteButton"],
// });


