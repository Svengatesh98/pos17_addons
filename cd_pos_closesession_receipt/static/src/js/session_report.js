/** @odoo-module **/

import { useService } from "@web/core/utils/hooks";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { ClosePosPopup } from "@point_of_sale/app/navbar/closing_popup/closing_popup";
import { patch } from "@web/core/utils/patch";
import { Input } from "@point_of_sale/app/generic_components/inputs/input/input";

import { parseFloat } from "@web/views/fields/parsers";
import { CloseReceipt } from "./close_receipt";
import { onMounted } from "@odoo/owl";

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
            };
        });
    },

    components: {CloseReceipt, Input },

    async confirm() {
        const sessionName = this.pos.pos_session.name;
        console.log("🧾 Session Name:", sessionName);
        const cash_counted_input = parseFloat(this.state.payments[this.props.default_cash_details.id].counted);
        const payment_type = this.props.default_cash_details.name;
        console.log("💰 Counted cash by user:", cash_counted_input);
        console.log("📘 Default payment type:", payment_type);
        const response = await this.orm.call(
            "pos.session",
            "post_closing_cash_details",
            [this.pos.pos_session.id, cash_counted_input]

        );

        console.log('response',response)

        await this.showReceipt();
        await this.closeSession();
    },
 

    async showReceipt() {
        const cash_counted_input = parseFloat(this.state.payments[this.props.default_cash_details.id].counted);
        const payment_type = this.props.default_cash_details.name;
        const notes = this.state.notes;
        const sessionId = this.pos.pos_session.id;
        if (!this.state.closeSessionData) return;


        await this.report.doAction(
            'cd_pos_closesession_receipt.action_session_closing_report',
            [this.pos.pos_session.id],
            cash_counted_input,
        );

        const result = await this.printer.print(
            CloseReceipt,
            {
                data: {
                    ...this.state.closeSessionData,
                    cash_counted_input,
                    payment_type,
                    notes,
                },
            },
            {
                webPrintFallback: true,
                autoPrint: true,
            }
        );


    }


});