/** @odoo-module **/

// import { Component, xml, useState, onMounted } from "@odoo/owl";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { registry } from "@web/core/registry";

// class SessionStartDialog extends Component {
//     static template = xml/* xml */`
//         <div class="session-start-overlay">
//             <t t-if="state.loading">
//                 <div class="loading-container">
//                     <div class="progress-bar-text">Loading...</div>
//                 </div>
//             </t>
//             <t t-else="">
//                 <div class="brand-caption animated-caption">
//                     <span>Cielo</span><span class="highlight">Digital</span>
//                 </div>
//                 <div class="dialog-content">
//                     <h2>Select Sale Order Type</h2>
//                     <div class="dialog-buttons">
//                         <t t-foreach="state.saleOrderTypes || []" t-as="type" t-key="type.id">
//                             <button
//                                 class="button"
//                                 t-att-class="type.buttonClass"
//                                 t-on-click="selectOrderType.bind(this, type)"
//                             >
//                                 <t t-esc="type.name"/>
//                             </button>
//                         </t>
//                         <t t-if="!state.saleOrderTypes?.length">
//                             <p>No Sale Order Types available.</p>
//                         </t>
//                     </div>
//                 </div>
//                   <div class="dialog-buttons" style="margin-top: 15px; text-align: center;">
//                 <button class="button btn btn-secondary" t-on-click="onBackClick">
//                     Back
//                 </button>
//             </div>
//             </t>
//         </div>
//     `;

//     setup() {
//         this.pos = usePos();
//         this.state = useState({
//             loading: true,
//             saleOrderTypes: [],
//             selectedOrderTypeName: null,
//         });

//         onMounted(async () => {
//             const saleOrderTypes = this.pos.saleOrderTypes || [];

//             // Map with button class
//             const orderTypes = saleOrderTypes.map(type => ({
//                 ...type,
//                 buttonClass: `button ${type.name.toLowerCase().replace(/\s+/g, '-')}`,
//             }));

//             this.state.saleOrderTypes = orderTypes;

//             // ✅ Set default sale_order_type (e.g., first one)
//             if (orderTypes.length > 0) {
//                 this.state.selectedOrderType = orderTypes[0];

//                 // Also set it in global POS state if needed
//                 this.pos.selectedOrderTypeId = orderTypes[0].id;
//                 this.pos.selectedOrderTypeName = orderTypes[0].name;
//                 this.pos.selectedOrderTypeTable = orderTypes[0].show_select_table_btn;

//                 // console.log("✅ Default selectedOrderType:", this.state.selectedOrderType);
//             }

//             await new Promise(resolve => setTimeout(resolve, 1000));
//             this.state.loading = false;
//         });

//     }
//     onBackClick() {
//         this.pos.closePos();
//     }

//     selectOrderType(orderType) {
//         // Save selection in global POS state
//         this.pos.selectedOrderTypeId = orderType.id;
//         this.pos.selectedOrderTypeName = orderType.name;
//         this.pos.selectedOrderTypeTable = orderType.show_select_table_btn;

//         // Always start with a fresh order
//         let order = this.pos.add_new_order();

//         // Attach sale order type to the order
//         if (order) {
//             order.set_sale_order_type_id(orderType.id);
//             order.set_sale_order_type_name(orderType.name);

//             // If it's not a table order, clear table + lines
//             if (!orderType.show_select_table_btn) {
//                 order.table = null;
//                 order.orderlines.forEach(line => order.remove_orderline(line));
//             }
//         }

//         // Navigate to the right screen
//         if (orderType.show_select_table_btn) {
//             this.pos.showScreen("FloorScreen");
//         } else {
//             this.pos.showScreen("ProductScreen");
//         }
//     }   
// }
// registry.category("pos_screens").add("SessionStartDialog", SessionStartDialog);

/** @odoo-module **/

// import { Component, xml, useState, onMounted } from "@odoo/owl";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { registry } from "@web/core/registry";

// class SessionStartDialog extends Component {
//     static template = xml/* xml */`
//         <div class="session-start-overlay">
//             <t t-if="state.loading">
//                 <div class="loading-container">
//                     <div class="progress-bar-text">Loading...</div>
//                 </div>
//             </t>
//             <t t-else="">
//                 <div class="brand-caption animated-caption">
//                     <span>Cielo</span><span class="highlight">Digital</span>
//                 </div>
//                 <div class="dialog-content">
//                     <h2>Select Sale Order Type</h2>
//                     <div class="dialog-buttons">
//                         <t t-foreach="state.saleOrderTypes || []" t-as="type" t-key="type.id">
//                             <button
//                                 class="button"
//                                 t-att-class="type.buttonClass"
//                                 t-on-click="selectOrderType.bind(this, type)"
//                             >
//                                 <t t-esc="type.name"/>
//                             </button>
//                         </t>
//                         <t t-if="!state.saleOrderTypes?.length">
//                             <p>No Sale Order Types available.</p>
//                         </t>
//                     </div>
//                 </div>
//                 <div class="dialog-buttons" style="margin-top: 15px; text-align: center;">
//                     <button class="button btn btn-secondary" t-on-click="onBackClick">
//                         Back
//                     </button>
//                 </div>
//             </t>
//         </div>
//     `;

//     setup() {
//         this.pos = usePos();
//         this.state = useState({
//             loading: true,
//             saleOrderTypes: [],
//             selectedOrderType: null,
//         });

//         onMounted(async () => {
//             const saleOrderTypes = this.pos.saleOrderTypes || [];

//             // 🔎 Filter based on current POS config
//             const currentConfigId = this.pos.config.id;
//             const orderTypes = saleOrderTypes
//                 .filter(type => type.pos_config_ids.length === 0 || type.pos_config_ids.includes(currentConfigId))
//                 .map(type => ({
//                     ...type,
//                     buttonClass: `button ${type.name.toLowerCase().replace(/\s+/g, '-')}`,
//                 }));

//             this.state.saleOrderTypes = orderTypes;
//             console.log('sale order types ', orderTypes)

//             // ✅ Auto-select first type
//             if (orderTypes.length > 0) {
//                 this.state.selectedOrderType = orderTypes[0];
//                 this._applyOrderType(orderTypes[0]);
//             }

//             await new Promise(resolve => setTimeout(resolve, 1000));
//             this.state.loading = false;
//         });
//     }

//     onBackClick() {
//         this.pos.closePos();
//     }
//     selectOrderType(orderType) {
//         this.state.selectedOrderType = orderType;
//         this._applyOrderType(orderType);

//         // Navigate to screen
//         if (orderType.show_select_table_btn) {
//             this.pos.showScreen("FloorScreen");
//         } else {
//             this.pos.showScreen("ProductScreen");
//         }
//     }

//     _applyOrderType(orderType) {
//         // Save globally
//         this.pos.selectedOrderTypeId = orderType.id;
//         this.pos.selectedOrderTypeName = orderType.name;
//         this.pos.selectedOrderTypeTable = orderType.show_select_table_btn;

//         // Always start with fresh order
//         const order = this.pos.add_new_order();
//         if (order) {
//             order.set_sale_order_type_id(orderType.id);
//             order.set_sale_order_type_name(orderType.name);

//             if (!orderType.show_select_table_btn) {
//                 order.table = null;
//                 order.orderlines.forEach(line => order.remove_orderline(line));
//             }
//         }
//     }
// }

// registry.category("pos_screens").add("SessionStartDialog", SessionStartDialog);


// ==============================================================================================

/** @odoo-module **/

import { Component, xml, useState, onMounted } from "@odoo/owl";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { registry } from "@web/core/registry";

class SessionStartDialog extends Component {
    static template = xml/* xml */`
        <div class="session-start-overlay">
            <t t-if="state.loading">
                <div class="loading-container">
                    <div class="progress-bar-text">Loading...</div>
                </div>
            </t>
            <t t-else="">
                <div class="brand-caption animated-caption">
                    <span>Cielo</span><span class="highlight">Digital</span>
                </div>
                <div class="dialog-content">
                    <h2>Select Sale Order Type</h2>
                    <div class="dialog-buttons">
                        <t t-foreach="state.saleOrderTypes || []" t-as="type" t-key="type.id">
                            <button
                                class="button"
                                t-att-class="type.buttonClass"
                                t-on-click="selectOrderType.bind(this, type)"
                            >
                                <t t-esc="type.name"/>
                            </button>
                        </t>
                        <t t-if="!state.saleOrderTypes?.length">
                            <p>No Sale Order Types available.</p>
                        </t>
                    </div>
                </div>
                <div class="dialog-buttons" style="margin-top: 15px; text-align: center;">
                    <button class="button btn btn-secondary" t-on-click="onBackClick">
                        Back
                    </button>
                </div>
            </t>
        </div>
    `;

    setup() {
        this.pos = usePos();
        this.state = useState({
            loading: true,
            saleOrderTypes: [],
            selectedOrderType: null,
        });

        onMounted(async () => {
            const saleOrderTypes = this.pos.saleOrderTypes || [];
            const currentConfigId = this.pos.config.id;

            // 🔎 Filter sale order types by POS config
            const orderTypes = saleOrderTypes
                .filter(type =>
                    type.pos_config_ids.length === 0 ||
                    type.pos_config_ids.includes(currentConfigId)
                )
                .map(type => ({
                    ...type,
                    buttonClass: `button ${type.name.toLowerCase().replace(/\s+/g, '-')}`,
                }));

            this.state.saleOrderTypes = orderTypes;

            // ✅ Store default globally (but no order yet)
            if (orderTypes.length > 0) {
                this.state.selectedOrderType = orderTypes[0];
                this.pos.selectedOrderTypeId = orderTypes[0].id;
                this.pos.selectedOrderTypeName = orderTypes[0].name;
                this.pos.selectedOrderTypeTable = orderTypes[0].show_select_table_btn;
                this.pos.selectedOrderTypeNumberIsRequired = orderTypes[0].is_order_number_required;
            }

            await new Promise(resolve => setTimeout(resolve, 1000));
            this.state.loading = false;
        });
    }

    onBackClick() {
        this.pos.closePos();  // or this.pos.showScreen("LoginScreen")
    }

    selectOrderType(orderType) {
        this.state.selectedOrderType = orderType;
        this._applyOrderType(orderType);

        // Navigate to correct screen
        this.pos.showScreen(orderType.show_select_table_btn ? "FloorScreen" : "ProductScreen");
    }

    _applyOrderType(orderType) {
        // Save globally
        this.pos.selectedOrderTypeId = orderType.id;
        this.pos.selectedOrderTypeName = orderType.name;
        this.pos.selectedOrderTypeTable = orderType.show_select_table_btn;
        this.pos.selectedOrderTypeNumberIsRequired = orderType.is_order_number_required;
        // ✅ Safely store partner ID if available
        this.pos.selectedOrderTypePartner = orderType.partner_id?.length ? orderType.partner_id[0] : null;

        console.log('Selected Sale Order Type Partner ID:', this.pos.selectedOrderTypePartner);
        // Create new order
        const order = this.pos.add_new_order();
        if (order) {
            order.set_sale_order_type_id(orderType.id);
            order.set_sale_order_type_name(orderType.name);
            // ✅ If Sale Order Type has a default partner, assign it
            // if (orderType.partner_id && orderType.partner_id[0]) {
            //     const partner = this.pos.db.get_partner_by_id(orderType.partner_id[0]);
            //     if (partner) {
            //         order.set_partner(partner);
            //     }
            //     console.log('partner', partner);
            // }
            // if (this.pos.selectedOrderTypePartner) {
            //     const partner = this.pos.db.get_partner_by_id(this.pos.selectedOrderTypePartner);
            //     if (partner) order.set_partner(partner);
            //      console.log('partner===========================>', partner);
            // }

            // Reset table + lines if not dine-in
            if (!orderType.show_select_table_btn) {
                order.table = null;
                order.orderlines.forEach(line => order.remove_orderline(line));
            }
        }
    }
}

registry.category("pos_screens").add("SessionStartDialog", SessionStartDialog);

// ======================================================================================================

