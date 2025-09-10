/** @odoo-module **/

/** @odoo-module **/

// import { _t } from "@web/core/l10n/translation";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { AbstractAwaitablePopup } from "@point_of_sale/app/popup/abstract_awaitable_popup";
// import { registry } from "@web/core/registry";
// import { useState } from "@web/core/utils/hooks";

// export class SaleTypePopup extends AbstractAwaitablePopup {
//     static template = "pos_restaurant.SaleTypePopup";
//     static defaultProps = {
//         cancelText: _t("Cancel"),
//         title: _t("Select Sale Type"),
//     };

//     setup() {
//         super.setup();
//         this.pos = usePos();
//         this.saleTypes = this.pos.saleOrderTypes || [];

//         // Reactive state for selected sale type
//         this.state = useState({ selectedSaleType: null });
//     }

//     selectSaleType = (saleType) => {
//         const order = this.pos.get_order();
//         if (order) {
//             // Update order
//             order.selectedSaleType = saleType;
//             // Update reactive state for UI
//             this.state.selectedSaleType = saleType;
//             // Confirm popup
//             this.confirm();
//         } else {
//             console.warn("No current order found in SaleTypePopup.");
//         }
//     }

//     confirm() {
//         this.props.resolve({ confirmed: true, payload: this.state.selectedSaleType });
//         this.cancel();
//     }

//     cancel() {
//         this.props.resolve({ confirmed: false, payload: null });
//         super.cancel();
//     }
// }

// registry.category("pos_screens").add("SaleTypePopup", SaleTypePopup);

// ========================
import { _t } from "@web/core/l10n/translation";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { AbstractAwaitablePopup } from "@point_of_sale/app/popup/abstract_awaitable_popup";
import { registry } from "@web/core/registry";

export class SaleTypePopup extends AbstractAwaitablePopup {
    static template = "pos_restaurant.SaleTypePopup";
    static defaultProps = {
        cancelText: _t("Cancel"),
        title: _t("Select Sale Type"),
    };

    setup() {
        super.setup();
        this.pos = usePos();
        this.saleTypes = this.pos.saleOrderTypes || [];
        console.log(' this.saleTypes', this.saleTypes)
        // const currentPosConfigId = this.pos.config.id;

        // Filter only sale types allowed for this POS config
        // this.saleTypes = (this.pos.saleOrderTypes || []).filter(
        //     (type) => type.pos_config_ids && type.pos_config_ids.includes(currentPosConfigId)
        // );

        // console.log('Filtered saleTypes:', this.saleTypes);
        this.selectedSaleType = null;
    }
    selectSaleType = (saleType) => {
        const order = this.pos.get_order();
        if (order) {
            order.selectedSaleType = saleType;
            this.selectedSaleType = saleType;
            this.confirm();
        } else {
            console.warn("No current order found in SaleTypePopup.");
        }
    }





    confirm() {
        this.props.resolve({ confirmed: true, payload: this.selectedSaleType });
        this.cancel();
    }

    cancel() {
        this.props.resolve({ confirmed: false, payload: null });
        super.cancel();
    }
}


registry.category("pos_screens").add("SaleTypePopup", SaleTypePopup);

// =========================================================================
// import { _t } from "@web/core/l10n/translation";
// import { AbstractAwaitablePopup } from "@point_of_sale/app/popup/abstract_awaitable_popup";

// export class SaleTypePopup extends AbstractAwaitablePopup {
//     static template = "pos_restaurant.SaleTypePopup";
//     static defaultProps = {
//         cancelText: _t("Cancel"),
//         title: _t("Select Sale Type"),
//         this.saleOrderTypes
//         // saleTypes: [
//         //     { id: "dine_in", name: _t("Dine-in") },
//         //     { id: "takeaway", name: _t("Takeaway") },
//         //     { id: "delivery", name: _t("Delivery") },
//         // ],
//     };

//     setup() {
//         super.setup();
//         this.selectedSaleType = null;
//     }

//     selectSaleType(saleType) {
//         this.selectedSaleType = saleType;
//         this.confirm();
//     }

//     confirm() {
//         this.props.resolve({ confirmed: true, payload: this.selectedSaleType });
//         this.cancel();
//     }

//     cancel() {
//         this.props.resolve({ confirmed: false, payload: null });
//         super.cancel();
//     }
// // }
