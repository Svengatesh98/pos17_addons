/** @odoo-module **/

// import { Component, onMounted, useState } from "@odoo/owl";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { useService } from "@web/core/utils/hooks";
// import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
// import { ConfirmPopup } from "@point_of_sale/app/utils/confirm_popup/confirm_popup";

// export class SaleTypeButton extends Component {
//     static template = "cd_pos_restaurant_customize.SaleTypeButton";

//     setup() {
//         this.pos = usePos();
//         this.popup = useService("popup");

//         this.sale_order_type_id = useState({ value: null });
//         this.sale_type_list = useState({ value: [] });
//         console.log(" this.sale_order_type_id ", this.sale_order_type_id )

//         onMounted(this.initSaleTypeData);
//     }

//     initSaleTypeData = () => {
//         const pos = this.pos;
//         const configId = pos.pos_session.config_id?.[0];

//         if (pos.sale_type && configId) {
//             this.sale_type_list.value = pos.sale_type.filter((saleType) => {
//                 return !saleType.pos_config_ids?.includes(configId);
//             });
//         }

//         const order = pos.get_order();
//         if (!order) return;

//         const saleTypeId = order.get_sale_order_type_id();
//         if (!saleTypeId) return;

//         this.sale_order_type_id.value = saleTypeId;

//         const saleType = pos.get_sale_order_type_record(saleTypeId);
//         const partnerId = saleType?.partner_id?.[0];
//         const partner = pos.db.get_partner_by_id(partnerId);

//         if (partner) {
//             const canUse = !pos.config.limit_partners ||
//                 pos.config.iface_available_partner_ids.includes(partner.id);
//             order.set_partner(canUse ? partner : null);
//         } else {
//             this.setDefaultClient(order);
//         }
//     };

//     setDefaultClient(order) {
//         const config = this.pos.config;
//         const defaultCustomerId = config.sh_default_customer_id?.[0];
//         const defaultCustomer = this.pos.db.get_partner_by_id(defaultCustomerId);

//         if (config.sh_enable_default_customer && defaultCustomerId) {
//             order.set_partner(defaultCustomer || null);
//         } else {
//             order.set_partner(null);
//         }
//     }

//     async onClick() {
//           const { confirmed } = await this.showPopup(SaleTypeWidget, {
//             title: "Sale Type",
//             body: "Please confirm your sale type.",
//         });

//         if (!confirmed) return;
//     }
// }

// // Register button in ProductScreen
// ProductScreen.addControlButton({
//     component: SaleTypeButton,
//     position: ["after", "OrderlineCustomerNoteButton"],
//       condition: function () {
//         return this.pos.config.module_pos_restaurant;
//     },
// });


/** @odoo-module **/

import { Component, onMounted, useState } from "@odoo/owl";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { useService } from "@web/core/utils/hooks";
import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { SaleTypeWidget } from "./SaleTypeWidget";  // make sure this import path is correct

export class SaleTypeButton extends Component {
    static template = "cd_pos_restaurant_customize.SaleTypeButton";

    setup() {
        this.pos = usePos();
        this.popup = useService("popup");

        this.sale_order_type_id = useState({ value: null });
        this.sale_type_list = useState({ value: [] });

        onMounted(this.initSaleTypeData);
    }

    initSaleTypeData = () => {
        const pos = this.pos;
        const configId = pos.pos_session.config_id?.[0];

        if (pos.sale_type && configId) {
            this.sale_type_list.value = pos.sale_type.filter((saleType) => {
                return !saleType.pos_config_ids?.includes(configId);
            });
        }

        const order = pos.get_order();
        if (!order) return;

        const saleTypeId = order.get_sale_order_type_id();
        if (!saleTypeId) return;

        this.sale_order_type_id.value = saleTypeId;

        const saleType = pos.get_sale_order_type_record(saleTypeId);
        const partnerId = saleType?.partner_id?.[0];
        const partner = pos.db.get_partner_by_id(partnerId);

        if (partner) {
            const canUse = !pos.config.limit_partners ||
                pos.config.iface_available_partner_ids.includes(partner.id);
            order.set_partner(canUse ? partner : null);
        } else {
            this.setDefaultClient(order);
        }
    };

    setDefaultClient(order) {
        const config = this.pos.config;
        const defaultCustomerId = config.sh_default_customer_id?.[0];
        const defaultCustomer = this.pos.db.get_partner_by_id(defaultCustomerId);

        if (config.sh_enable_default_customer && defaultCustomerId) {
            order.set_partner(defaultCustomer || null);
        } else {
            order.set_partner(null);
        }
    }

    async onClick() {
    console.log("SaleTypeButton clicked");
    const { confirmed, payload } = await this.popup.add(SaleTypeWidget, {
        title: "Select Sale Type",
        saleTypes: this.sale_type_list.value,
        selectedId: this.sale_order_type_id.value,
    });

    if (confirmed && payload?.saleTypeId) {
        const order = this.pos.get_order();
        order.set_sale_order_type_id(payload.saleTypeId);
        this.sale_order_type_id.value = payload.saleTypeId;
    }
}


    // async onClick() {
    //     const { confirmed, payload } = await this.popup.add(SaleTypeWidget, {
    //         title: "Select Sale Type",
    //         saleTypes: this.sale_type_list.value,
    //         selectedId: this.sale_order_type_id.value,
    //     });

    //     if (confirmed && payload?.saleTypeId) {
    //         const order = this.pos.get_order();
    //         order.set_sale_order_type_id(payload.saleTypeId);
    //         this.sale_order_type_id.value = payload.saleTypeId;
    //     }
    // }
}

ProductScreen.addControlButton({
    component: SaleTypeButton,
    position: ["after", "OrderlineCustomerNoteButton"],
    condition() {
        return this.pos.config.module_pos_restaurant;
    },
});
