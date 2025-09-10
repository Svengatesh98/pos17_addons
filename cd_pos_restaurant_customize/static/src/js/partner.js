/** @odoo-module */

// import { Order, Orderline, Payment } from "@point_of_sale/app/store/models";
// import { patch } from "@web/core/utils/patch";

// patch(Order.prototype, {

//     setup() {
//         super.setup(...arguments);
//         var default_customer = this.pos.config.res_partner_id;
        
//         var default_customer_by_id = this.pos.db.get_partner_by_id(default_customer[0]);
//         if(default_customer_by_id){
//             this.set_partner(default_customer_by_id);
//         } else{
//             this.set_partner(null);
//         }
        
//     },
    
// });

import { Order } from "@point_of_sale/app/store/models";
import { patch } from "@web/core/utils/patch";

patch(Order.prototype, {
    setup() {
        super.setup(...arguments);

        // 1️⃣ Try to use the partner from the selected Sale Order Type
        let partner = null;
        if (this.pos.selectedOrderTypePartner) {
            partner = this.pos.db.get_partner_by_id(this.pos.selectedOrderTypePartner);
        }

        // 2️⃣ Fallback to POS default customer if no sale order type partner
        if (!partner && this.pos.config.res_partner_id?.length) {
            partner = this.pos.db.get_partner_by_id(this.pos.config.res_partner_id[0]);
        }

        // 3️⃣ Set the partner on the order
        if (partner) {
            this.set_partner(partner);
        } else {
            this.set_partner(null);
        }
    },
});
