
/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { PartnerDetailsEdit } from "@point_of_sale/app/screens/partner_list/partner_editor/partner_editor";
console.log("PartnerListScreen is patched")


patch(PartnerDetailsEdit.prototype, {
    setup() {
        super.setup(...arguments);
        // this.pos = usePos();
        const partner = this.props.partner;
        console.log('partner Nmae:',partner.name);
        console.log("Enable max discount:", partner.sh_enable_max_dic);
        console.log("Max discount value:", partner.sh_maximum_discount);
        console.log("Discount type:", partner.sh_discount_type);
    },
});



 

