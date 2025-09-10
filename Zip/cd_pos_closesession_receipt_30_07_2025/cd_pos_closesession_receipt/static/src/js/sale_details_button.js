/** @odoo-module **/
import { useService } from "@web/core/utils/hooks";
// import { renderToElement } from "@web/core/utils/render";
// import { ErrorPopup } from "@point_of_sale/app/errors/popups/error_popup";
import { Component } from "@odoo/owl";
import { usePos } from "@point_of_sale/app/store/pos_hook";

export class PosSessionDetailsButton extends Component {
    static template = "cd_pos_closesession_popup.PosSessionDetailsButton";

    setup() {
        super.setup(...arguments);
        this.pos = usePos();
        this.popup = useService("popup");
        this.orm = useService("orm");
        //this.hardwareProxy = useService("hardware_proxy");
    }

     async onClick() {
        this.pos.showScreen("CloseReceiptScreen");

    };

//     async onClick() {
//         const sessionId = this.pos.pos_session.id;
//         console.log("🧾 Generating Sales Report for Session:", sessionId);


//         // Correct RPC call to your custom AbstractModel
//         const saleDetails = await this.orm.call(
//             "report.cd_pos_closesession_popup.session_closing_report",
//             "_get_report_values",
//             [[sessionId], {}]  
//         );
//         console.lo("✅ sales details:", saleDetails);

//         const report = renderToElement(
//             "cd_pos_closesession_popup.report_session_closing_report",
//             {
//                 // ...saleDetails,
//                 // date_time: new Date().toLocaleString(),
//                 // session_name: this.pos.pos_session.name,
//             }
//         );
// //
//        // const { successful, message } = await this.hardwareProxy.printer.printReceipt(report);

//         if (!successful) {
//             await this.popup.add(ErrorPopup, {
//                 title: message?.title || "Print Error",
//                 body: message?.body || "Could not print the session report.",
//             });
//         }
//     }

}