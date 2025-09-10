/** @odoo-module */
import { Component, useState, onMounted } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { useService } from "@web/core/utils/hooks";
import { useAsyncLockedMethod } from "@point_of_sale/app/utils/hooks";
import { KitchenReceipt } from "./KitchenReceipt";

export class KitchenReceiptScreen extends Component {
    static template = "custom_pos_screen.KitchenReceiptScreen";
    static storeOnOrder = false;
    static components = { KitchenReceipt };

    setup() {
        this.pos = usePos();
        this.printer = useService("printer");
        this.click = useAsyncLockedMethod(this.click);
        this.state = useState({ kitchenData: null });

        onMounted(() => {
            const order = this.pos.get_order();
            const orderlinesArray = order.get_orderlines().map((line, index) => ({
                id: line.cid || index,
                name: line.product.display_name,
                arabicName: line.product?.arabic_name || "",
                qty: line.quantity,
                note: line.customerNote|| "",
            }));

            this.state.kitchenData = {
                date: new Date().toLocaleString(),
                name: order.name,
                floor: order.table?.floor?.name || "",
                table: order.table?.name || "",
                orderlines: orderlinesArray,
            };
            console.log("🔎 Kitchen Receipt Data:", this.state.kitchenData);
        });
    }

    back() {
        this.pos.showScreen("ProductScreen");
    }

    async click() {
        if (!this.state.kitchenData) return;

        const result = await this.printer.print(
            KitchenReceipt,
            { data: this.state.kitchenData },
            { webPrintFallback: true }
        );

        console.log("Kitchen receipt print result:", result);
    }
}

registry.category("pos_screens").add("KitchenReceiptScreen", KitchenReceiptScreen);


// import { registry } from "@web/core/registry";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { Component } from "@odoo/owl";
// import { useService } from "@web/core/utils/hooks";
// import { useAsyncLockedMethod } from "@point_of_sale/app/utils/hooks";
// import { KitchenReceipt } from "./KitchenReceipt";  // <-- IMPORTANT
// import { useState } from "@odoo/owl";
// export class KitchenReceiptScreen extends Component {
//     static template = "custom_pos_screen.KitchenReceiptScreen";
//     static storeOnOrder = false;
//     static components = { KitchenReceipt };  

//     setup() {
//         this.pos = usePos();
//         this.printer = useService("printer");
//         this.click = useAsyncLockedMethod(this.click);
//           this.state = useState({ kitchenData: null });
//     }

//     back() {
//         this.pos.showScreen("ProductScreen");
//     }

//     async click() {
  
//         // const order = this.pos.get_order();
//         // const orderlines = order.get_orderlines();

//         // const kitchenData = {
        
//         // };
//         //     console.log("Kitchen receipt print status:",kitchenData);

//         // const result = await this.printer.print(
//         //     KitchenReceipt,
//         //     { data:  kitchenData },
//         //     { webPrintFallback: true }
//         // );
  

//         // console.log("Kitchen receipt print status:", result);
// //         const order = this.pos.get_order();
// // const baseData = order.export_for_printing();
// // const orderlines = order.get_orderlines().map((line, index) => ({
// //     id: line.cid || index,
// //     name: line.product.display_name,
// //     qty: line.quantity,
// //     note: line.get_note?.() || "",
// // }));
// // console.log('orderlines',orderlines)
// //  this.kitchenData  = {
// //     ...baseData,
// //     orderlines: orderlines,
// // };

// // const order = this.pos.get_order();

// // const kitchenData = {
// //     date: new Date().toLocaleString(),
// //     name: order.name,
// //     floor: order.table?.floor?.name || "",
// //     table: order.table?.name || "",
// //     orderlines: order.get_orderlines().map((line, index) => ({
// //         id: line.cid || index,
// //         name: line.product.display_name,
// //         arabicName: line.product?.arabic_name,
// //         qty: line.quantity,
// //         note: line.get_note?.() || "",
       
// //     })),
// // };
// const order = this.pos.get_order();

// const orderlinesArray = order.get_orderlines().map((line, index) => ({
//     id: line.cid || index,
//     name: line.product.display_name,
//     arabicName: line.product?.arabic_name || "",
//     qty: line.quantity,
//     note: line.get_note?.() || "",
// }));

//   let kitchenData = {
//     date: new Date().toLocaleString(),
//     name: order.name,
//     floor: order.table?.floor?.name || "",
//     table: order.table?.name || "",
//     orderlines: orderlinesArray, // ✅ plain array
// };

//  console.log("Kitchen receipt print status:", kitchenData);
// // await this.printer.print(KitchenReceipt, { data: kitchenData });
//   this.state.kitchenData = kitchenData;


// const result = await this.printer.print(
//     KitchenReceipt,
//     { data:kitchenData },
//     { webPrintFallback: true }
// );


//         // if (!result) {
//         //     this.pos.showTempScreen("BillScreen");
//         // }
//     }
// }

// registry.category("pos_screens").add("KitchenReceiptScreen", KitchenReceiptScreen);
