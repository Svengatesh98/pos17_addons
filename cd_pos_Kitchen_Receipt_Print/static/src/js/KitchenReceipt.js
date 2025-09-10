/** @odoo-module **/

import { Component } from "@odoo/owl";

export class KitchenReceipt extends Component {
    static template = "cd_pos_Kitchen_Receipt_Print.KitchenReceipt";
    static props = {
        data: Object,
    };
}
