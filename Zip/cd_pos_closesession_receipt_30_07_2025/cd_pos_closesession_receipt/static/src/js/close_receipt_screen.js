


/** @odoo-module */
import { Component, useState, onMounted } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { useService } from "@web/core/utils/hooks";
import { useAsyncLockedMethod } from "@point_of_sale/app/utils/hooks";
import { CloseReceipt } from "./close_receipt";

export class CloseReceiptScreen extends Component {
    static template = "cd_pos_closesession_popup.CloseReceiptScreen";
    static storeOnOrder = false;
    static components = { CloseReceipt };

    setup() {
        this.pos = usePos();
        this.printer = useService("printer");
        this.click = useAsyncLockedMethod(this.click);
        this.state = useState({ closeSessionData: null });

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
            // const street = partner?.street;
            // const zipcode =partner

            // console.log("Company Street:", street);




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
    }

    back() {
        this.pos.showScreen("ProductScreen");
    }

    async click() {

        if (!this.state.closeSessionData) return;

        const result = await this.printer.print(
            CloseReceipt,
            {
                data: this.state.closeSessionData,
            },
            { webPrintFallback: true }
        );

        console.log("🖨️ Close receipt print result:", result);
    }
}

registry.category("pos_screens").add("CloseReceiptScreen", CloseReceiptScreen);

// import { Component, useState, onMounted } from "@odoo/owl";
// import { registry } from "@web/core/registry";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { useService } from "@web/core/utils/hooks";
// import { useAsyncLockedMethod } from "@point_of_sale/app/utils/hooks";
// import { CloseReceipt } from "./close_receipt";

// export class CloseReceiptScreen extends Component {
//     static template = "cd_pos_closesession_popup.CloseReceiptScreen";
//     static storeOnOrder = false;
//     static components = { CloseReceipt };

//     setup() {
//         this.pos = usePos();
//         this.printer = useService("printer");
//         this.click = useAsyncLockedMethod(this.click);
//         this.state = useState({ closeSessionData: null });

//         onMounted(async () => {
//             const data = await this.pos.getClosePosInfo();  // from PosStore
//             //  this.state.closeSessionData = data;
//             const sessionName = this.pos.pos_session.name;
//             const companyName = this.pos.company.name;
//             const Name = this.pos.company.partner_id[1];
//             const companyId = this.pos.company.id;
//             const company = this.pos.company
//             console.log("🧾 companyLogo:", company);
//             this.state.closeSessionData = {
//                 ...data,
//                 session_name: sessionName,
//                 company_name: companyName,
//                 company_partner: Name,
//                 company_id: companyId,// 👈 Add session name into the data
//             }; // ✅ properly assigned
//         });


//     }

//     back() {
//         this.pos.showScreen("ProductScreen");
//     }

//     async click() {
//         const sessionName = this.pos.pos_session?.name;
//         const companyName = this.pos.company.name;
//         const companyLogo = this.pos.company.logo;

//         if (!this.state.closeSessionData || !sessionName) return;

//         const result = await this.printer.print(
//             CloseReceipt,
//             {
//                 data: this.state.closeSessionData,
//                 company_id: this.pos.company?.id,
//                 session_name: sessionName,
//                 company_name: companyName,
//                 company_logo: companyLogo,
//             },
//             { webPrintFallback: true }
//         );

//         console.log("Kitchen receipt print result:", result);
//     }
// }

// registry.category("pos_screens").add("CloseReceiptScreen", CloseReceiptScreen);

