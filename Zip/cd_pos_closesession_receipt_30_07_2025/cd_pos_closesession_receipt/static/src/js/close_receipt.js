/** @odoo-module **/
import { Component } from "@odoo/owl";

export class CloseReceipt extends Component {
    static template = "cd_pos_closesession_popup.CloseReceipt";
    static props = {
        data: Object,
    };
}