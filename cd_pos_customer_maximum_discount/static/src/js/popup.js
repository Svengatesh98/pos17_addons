/** @odoo-module */
import { AbstractAwaitablePopup } from "@point_of_sale/app/popup/abstract_awaitable_popup";
import { _lt } from "@web/core/l10n/translation";
import { registry } from "@web/core/registry";
console.log("cd_pos_customer_maximum_discount..CustomAlertPopup");

export class CustomAlertPopup extends AbstractAwaitablePopup {
    static template = "cd_pos_customer_maximum_discount.CustomAlertPopup";

    static defaultProps = {
        title: "",
        body: "",
        confirmText: _lt("OK"),
    };

    setup() {
        super.setup();
        console.log("✅ CustomAlertPopup initialized");
    }
}

// ✅ REGISTER IT — this is the critical step!
registry.category("popups").add("CustomAlertPopup", CustomAlertPopup);