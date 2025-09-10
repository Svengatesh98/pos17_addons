/** @odoo-module **/
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
// import { Component } from "@odoo/owl";
// // import { OrderReceipt } from "@point_of_sale/app/screens/receipt_screen/receipt/order_receipt";
// import { useService } from "@web/core/utils/hooks";
// import { useAsyncLockedMethod } from "@point_of_sale/app/utils/hooks";
// import { KitchenReceipt } from "./KitchenReceipt"; 
// export class PoskitchenReceiptButton extends Component {
//     static template = "pos_restaurant.PoskitchenReceiptButton";
//      static components = { KitchenReceipt };  
//     setup() {
//         this.pos = usePos();
//         this.printer = useService("printer");
//         this.click = useAsyncLockedMethod(this.click);
//     }

//     _isDisabled() {
//         const order = this.pos.get_order();
//         if (!order) {
//             return false;
//         }
//         return order.get_orderlines().length === 0;
//     }

//     // async click() {
//     // // this.pos.showScreen("KitchenReceiptScreen");
//     //     const result = await this.printer.print(OrderReceipt, {
//     //         data: this.pos.get_order()
//     //             .export_for_printing(),
//     //         formatCurrency: this.env.utils.formatCurrency,
//     //     });

//     //     console.log("Kitchen receipt print status:", result);

//     //     if (!result) {
//     //         this.pos.showTempScreen("BillScreen");
//     //     }
//     // }

//      async onClick() {
      
//             // const order = this.pos.get_order();
//             // const orderlines = order.get_orderlines();
    
//             // const kitchenData = {
            
//             // };
//             //     console.log("Kitchen receipt print status:",kitchenData);
    
//             // const result = await this.printer.print(
//             //     KitchenReceipt,
//             //     { data:  kitchenData },
//             //     { webPrintFallback: true }
//             // );
      
    
//             // console.log("Kitchen receipt print status:", result);
//     //         const order = this.pos.get_order();
//     // const baseData = order.export_for_printing();
//     // const orderlines = order.get_orderlines().map((line, index) => ({
//     //     id: line.cid || index,
//     //     name: line.product.display_name,
//     //     qty: line.quantity,
//     //     note: line.get_note?.() || "",
//     // }));
//     // console.log('orderlines',orderlines)
//     //  this.kitchenData  = {
//     //     ...baseData,
//     //     orderlines: orderlines,
//     // };
    
//     // const order = this.pos.get_order();
    
//     // const kitchenData = {
//     //     date: new Date().toLocaleString(),
//     //     name: order.name,
//     //     floor: order.table?.floor?.name || "",
//     //     table: order.table?.name || "",
//     //     orderlines: order.get_orderlines().map((line, index) => ({
//     //         id: line.cid || index,
//     //         name: line.product.display_name,
//     //         arabicName: line.product?.arabic_name,
//     //         qty: line.quantity,
//     //         note: line.get_note?.() || "",
           
//     //     })),
//     // };
//     const order = this.pos.get_order();
    
//     const orderlinesArray = order.get_orderlines().map((line, index) => ({
//         id: line.cid || index,
//         name: line.product.display_name,
//         arabicName: line.product?.arabic_name || "",
//         qty: line.quantity,
//         note: line.get_note?.() || "",
//     }));
    
//       let kitchenData = {
//         date: new Date().toLocaleString(),
//         name: order.name,
//         floor: order.table?.floor?.name || "",
//         table: order.table?.name || "",
//         orderlines: orderlinesArray, // ✅ plain array
//     };
    
//      console.log("Kitchen receipt print status:", kitchenData);
//     // await this.printer.print(KitchenReceipt, { data: kitchenData });
    
    
    
//     const result = await this.printer.print(
//         KitchenReceipt,
//         { data:kitchenData },
//         { webPrintFallback: true }
//     );
    
    
//             // if (!result) {
//             //     this.pos.showTempScreen("BillScreen");
//             // }
//         }



// }


// ProductScreen.addControlButton({
//     component: PoskitchenReceiptButton,
//     position: ["before", "OrderlineCustomerNoteButton"],
//     condition: function () {
//         return this.pos.config.module_pos_restaurant;
//     },
// });

import { _t } from "@web/core/l10n/translation";
import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { useService } from "@web/core/utils/hooks";
import { Component } from "@odoo/owl";
import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { TextAreaPopup } from "@point_of_sale/app/utils/input_popups/textarea_popup";


export class PoskitchenReceiptButton extends Component {
    static template = "pos_restaurant.PoskitchenReceiptButton";

    setup() {
        this.pos = usePos();
        this.popup = useService("popup");
    }

    async onClick() {
        this.pos.showScreen("KitchenReceiptScreen");

    };
}



ProductScreen.addControlButton({
    component: PoskitchenReceiptButton,
    position: ["before", "OrderlineCustomerNoteButton"],
    condition: function () {
        return this.pos.config.module_pos_restaurant;
    },
});