
/** @odoo-module **/
// import { registry } from "@web/core/registry";
// import { Component } from "@odoo/owl";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { useService } from "@web/core/utils/hooks";
// // Previously SaletypeNameWidget
// export class SaleTypeName extends Component {
//     setup() {
//     super.setup();
//         this.pos = usePos();
//         this.popup = useService("popup");
//     }
//     get saletypename() {
//         const { name } = this.env.pos.get_saletype();
//         return this.env.pos.get_saletype();
//     }
// }
// SaleTypeName.template = 'SaleTypeName';

// registry.Component.add(SaleTypeName);

// // registry.category("pos_screens").add("PaymentScreen", PaymentScreen);
/** @odoo-module **/
import { registry } from "@web/core/registry";
import { Component } from "@odoo/owl";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { useService } from "@web/core/utils/hooks";

export class SaleTypeName extends Component {
    setup() {
        super.setup();
        this.pos = usePos();
        this.popup = useService("popup");
    }
    get saletypename() {
        console.log("saletypename",saletypename)
        return this.pos.get_saletype();
    }
}
SaleTypeName.template = "SaleTypeName";

registry.category("components").add("SaleTypeName", SaleTypeName);

// Remove or fix the PaymentScreen registration line as needed
// For example, if you want to patch PaymentScreen, import it and patch it explicitly

