/** @odoo-module **/
// import { useService } from "@web/core/utils/hooks";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { ClosePosPopup } from "@point_of_sale/app/navbar/closing_popup/closing_popup";
// import { patch } from "@web/core/utils/patch";
// import { ErrorPopup } from "@point_of_sale/app/errors/popups/error_popup";
// import { CloseSessionReceipt } from "./CloseSessionReceipt"
// // /home/cielovengatesh/pos17_addons/cd_pos_closesession_popup/static/src/js/CloseSessionReceipt.js

// // import { Input } from "@point_of_sale/app/generic_components/inputs/input/input";
// // import { PosSessionDetailsButton } from "./sale_details_button";
// import { renderToElement } from "@web/core/utils/render";


// patch(ClosePosPopup.prototype, {
//     setup() {
//         super.setup(...arguments);
//         console.log("🟢 DetailsButton component rendered");
//         this.pos = usePos();
//         this.popup = useService("popup");
//         this.orm = useService("orm");
//         this.hardwareProxy = useService("hardware_proxy");
//         this.printer = useService("printer");
//     },

//     // components: { PosSessionDetailsButton, Input },

//     async confirm() {
//         const sessionName = this.pos.pos_session.name;
//         console.log("🧾 Session Name:", sessionName);


//         //  await this.closeSession();

//         // Then show and print the receipt
//         console.log("print is printed");
//         await this.showReceipt();
//         console.log("print is printed is completed");




//     },
//     async showReceipt() {
//         try {
//             console.log("🟢 Fetching session data for printing...");
//             const sessionData = await this.orm.call("pos.session", "get_closing_control_data", [
//                 [this.pos.pos_session.id],
//             ]);

//             console.log("✅ Session Data:", sessionData);

//             // const receiptEl = renderToElement(
//             //     "cd_pos_closesession_popup.CloseSessionReceipt",  // JS QWeb template
//             //     {
//             //         ...sessionData,
//             //         date_time: new Date().toLocaleString(),
//             //         session_name: this.pos.pos_session.name,
//             //     }
//             // );

//             const result = await this.printer.print(
//                 CloseSessionReceipt,
//                 {
//                     data: sessionData,
//                     date_time: new Date().toLocaleString(),
//                     session_name: this.pos.pos_session.name,
//                 },
//                 { webPrintFallback: true }
//             );

//             // const { successful, message } = await this.hardwareProxy.printer.printReceipt(receiptEl);// ✅ Use this.printer

//         //     if (!successful) {
//         //         await this.popup.add(ErrorPopup, {
//         //             title: message?.title || "Print Error",
//         //             body: message?.body || "Could not print the session report.",
//         //         });
//         //     } else {
//         //         console.log("🖨️ Receipt printed successfully.");
//         //     }
//         } catch (error) {
//             console.error("❌ Failed to generate and print report:", error);
//             await this.popup.add(ErrorPopup, {
//                 title: "Report Error",
//                 body: error.message || "Failed to fetch session data or print receipt.",
//             });
//          }
//     }



//     //     async showReceipt() {
//     //     try {
//     //         console.log("🟢 Fetching session data for printing...");
//     //         const sessionData = await this.orm.call("pos.session", "get_closing_control_data", [
//     //             [this.pos.pos_session.id],
//     //         ]);

//     //         console.log("✅ Session Data:", sessionData);

//     //         const receiptEl = renderToElement(
//     //             "cd_pos_closesession_popup.CloseSessionReceipt",  // JS QWeb template
//     //             {
//     //                 ...sessionData,
//     //                 date_time: new Date().toLocaleString(),
//     //                 session_name: this.pos.pos_session.name,
//     //             }
//     //         );

//     //         const { successful, message } = await this.hardwareProxy.printer.printReceipt(receiptEl);

//     //         if (!successful) {
//     //             await this.popup.add(ErrorPopup, {
//     //                 title: message?.title || "Print Error",
//     //                 body: message?.body || "Could not print the session report.",
//     //             });
//     //         } else {
//     //             console.log("🖨️ Receipt printed successfully.");
//     //         }
//     //     } catch (error) {
//     //         console.error("❌ Failed to generate and print report:", error);
//     //         await this.popup.add(ErrorPopup, {
//     //             title: "Report Error",
//     //             body: error.message || "Failed to fetch session data or print receipt.",
//     //         });
//     //     }
//     // }

// });


// import { useService } from "@web/core/utils/hooks";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { ClosePosPopup } from "@point_of_sale/app/navbar/closing_popup/closing_popup";
// import { patch } from "@web/core/utils/patch";
// import { Input } from "@point_of_sale/app/generic_components/inputs/input/input";
// import { PosSessionDetailsButton } from "./sale_details_button";
// import { parseFloat } from "@web/views/fields/parsers";


// patch(ClosePosPopup.prototype, {
//     setup() {
//         super.setup(...arguments);
//         console.log("🟢 DetailsButton component rendered");
//         this.pos = usePos();
//         this.popup = useService("popup");
//         this.orm = useService("orm");
//         this.hardwareProxy = useService("hardware_proxy");
//     },

//     components: { PosSessionDetailsButton, Input },

//     async confirm() {
//         const sessionName = this.pos.pos_session.name;
//         console.log("🧾 Session Name:", sessionName);
//         const cash_counted_input = parseFloat(this.state.payments[this.props.default_cash_details.id].counted);
//         console.log("💰 Counted cash by user:", cash_counted_input);


//         //await this.closeSession();

//         // Then show and print the receipt
//         console.log("print is printed");
//         await this.showReceipt();
//         console.log("print is printed is completed");


//     },
//     async showReceipt() {
//         this.pos.showScreen("CloseReceiptScreen");
//         // try {
//         //     console.log("🟡 Calling report.doAction for session ID:", this.pos.pos_session.id);

//         //     // const result = await this.report.doAction(
//         //     //     'cd_pos_closesession_popup.action_session_closing_report',
//         //     //     [this.pos.pos_session.id]
//         //     // );

//         //     console.log("✅ Report action executed successfully:", result);
//         //     return result;
//         // } catch (error) {
//         //     console.error("❌ Failed to generate PDF report:", error);
//         // }
//     }

//     // async showReceipt() {
//     //     return this.report.doAction(
//     //         'cd_pos_closesession_popup.action_session_closing_report',
//     //         [this.pos.pos_session.id]
//     //     );
//     // }
// });









import { useService } from "@web/core/utils/hooks";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { ClosePosPopup } from "@point_of_sale/app/navbar/closing_popup/closing_popup";
import { patch } from "@web/core/utils/patch";
import { Input } from "@point_of_sale/app/generic_components/inputs/input/input";
import { PosSessionDetailsButton } from "./sale_details_button";
import { parseFloat } from "@web/views/fields/parsers";
import { CloseReceipt } from "./close_receipt";
import { Component, useState, onMounted } from "@odoo/owl";

import { useAsyncLockedMethod } from "@point_of_sale/app/utils/hooks";


patch(ClosePosPopup.prototype, {

    setup() {
        super.setup(...arguments);
        console.log("🟢 DetailsButton component rendered");
        this.pos = usePos();
        this.popup = useService("popup");
        this.orm = useService("orm");
        this.printer = useService("printer");
        this.hardwareProxy = useService("hardware_proxy");
        this.click = useAsyncLockedMethod(this.click);


        onMounted(async () => {
            const data = await this.pos.getClosePosInfo();  // your custom method from PosStore
            const posSessiondata = this.pos.pos_session;
            console.log('pos session name', posSessiondata)
            const company = this.pos.company;
            const companyName = company?.name;
            const companyPartnerName = company?.partner_id?.[1];
            const companyId = company?.id;
            const tax_id = company.vat;
            console.log('company', company);
            console.log('company', tax_id);
            const partnerId = company?.partner_id?.[0];  // Get ID
            const partner = this.pos.partners?.find(p => p.id === partnerId); // From loaded partner list
            console.log('partner', partner)
            this.state.closeSessionData = {
                ...data,
                session: posSessiondata,
                company_name: companyName,
                company_partner: companyPartnerName,
                company_id: companyId,
                company_taxid: tax_id,
                partner: partner,

                // You can optionally add other fields here if needed
            };
        });
    },

    components: { PosSessionDetailsButton, CloseReceipt, Input },

    async confirm() {
        const sessionName = this.pos.pos_session.name;
        console.log("🧾 Session Name:", sessionName);
        const cash_counted_input = parseFloat(this.state.payments[this.props.default_cash_details.id].counted);
        console.log("💰 Counted cash by user:", cash_counted_input);

        await this.showReceipt();
        await this.closeSession();

        // Then show and print the receipt
        console.log("print is printed");

        console.log("print is printed is completed");


    },
    // async showReceipt() {
    //     const cash_counted_input = parseFloat(this.state.payments[this.props.default_cash_details.id].counted);
    //      const notes = this.state.notes;
    //     console.log("💰 Counted cash by user:", cash_counted_input);
    //      console.log("📝 Notes from user:", notes);
    //     // this.pos.showScreen("CloseReceiptScreen");
    //     if (!this.state.closeSessionData) return;

    //     // const result = await this.printer.print(
    //     //     CloseReceipt,
    //     //     {
    //     //         data: this.state.closeSessionData,
    //     //     },
    //     //     { webPrintFallback: true }
    //     // );
    //     const result = await this.printer.print(
    //         CloseReceipt,
    //         {
    //             data: {
    //                 ...this.state.closeSessionData,
    //                 cash_counted_input,
    //                 notes, // ✅ include inside the data object
    //             },
    //         },
    //         { webPrintFallback: true ,
    //              autoPrint: true, 
    //         }
    //     );

    //     console.log("🖨️ Close receipt print result:", result);

    // }

    async showReceipt() {
        const cash_counted_input = parseFloat(this.state.payments[this.props.default_cash_details.id].counted);
        const notes = this.state.notes;

        if (!this.state.closeSessionData) return;

        // 1️⃣ Generate the QWeb PDF Report (downloads or shows in browser)
        // await this.report.doAction(
        //     'cd_pos_closesession_popup.action_session_closing_report',
        //     [this.pos.pos_session.id]
        // );



        // 2️⃣ Print the receipt using POS printer
        const result = await this.printer.print(
            CloseReceipt,
            {
                data: {
                    ...this.state.closeSessionData,
                    cash_counted_input,
                    notes,
                },
            },
            {
                webPrintFallback: true,
                autoPrint: true,
            }
        );

        console.log("🖨️ POS Receipt print result:", result);
    }

    // async showReceipt() {
    //     return this.report.doAction(
    //         'cd_pos_closesession_popup.action_session_closing_report',
    //         [this.pos.pos_session.id]
    //     );
    // }
});