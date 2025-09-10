
/** @odoo-module **/
import { Component, xml, useState, onMounted } from "@odoo/owl";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { registry } from "@web/core/registry";

class SessionStartDialog extends Component {
    static template = xml`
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
                        <button class="button dinein" t-on-click="() => this.selectOrderType('Dine In')">Dine In</button>
                        <button class="button takeaway" t-on-click="() => this.selectOrderType('Takeaway')">Takeaway</button>
                    </div>
                </div>
            </t>
        </div>
    `;


    // <div class="session-start-overlay">
    //         <t t-if="state.loading">
    //             <div class="loading-container">
    //                 <div class="progress-bar-text">Loading...</div>
    //             </div>
    //         </t>
    //         <t t-else="">
    //         <div class="brand-caption animated-caption">
    //             <span>Cielo</span><span class="highlight">Digital</span>
    //        </div>

    //             <div class="dialog-content">
    //                 <h2>Select Sale Order Type</h2>
    //                 <div class="dialog-buttons">
    //                     <button class="button dinein" t-on-click="() => this.selectOrderType('Dine In')">Dine In</button>
    //                     <button class="button takeaway" t-on-click="() => this.selectOrderType('Takeaway')">Takeaway</button>
    //                 </div>
    //             </div>
    //         </t>
    //     </div>

    setup() {
        this.pos = usePos();
        this.state = useState({ loading: true });

        onMounted(async () => {
            await new Promise(resolve => setTimeout(resolve, 2000));
            this.state.loading = false;
        });
    }
      selectOrderType(type) {
        console.log(`✅ ${type} clicked`);
        this.pos.custom_data = { orderType: type };

        if (type === "Dine In") {
            this.pos.showScreen("FloorScreen");
        } else if (type === "Takeaway") {
            // Always create a new order for Takeaway to ensure a clean state
            this.pos.add_new_order();
            const currentOrder = this.pos.get_order();
            // Clear all table-related data
            currentOrder.table = null;
            currentOrder.tableId = null;
            currentOrder.pos_table = null;
            currentOrder.table_id = null;
            // Clear all order lines to empty the order widget
            while (currentOrder.orderlines.length > 0) {
                currentOrder.orderlines.remove(currentOrder.orderlines.at(0));
            }
            this.pos.showScreen("ProductScreen");
        }
    }
    //  selectOrderType(type) {
    //     console.log(`✅ ${type} clicked`);
    //     this.pos.custom_data = { orderType: type };

    //     if (type === "Dine In") {
    //         this.pos.showScreen("FloorScreen");
    //     } else if (type === "Takeaway") {
    //         // Always create a new order for Takeaway to ensure a clean state
    //         this.pos.add_new_order();
    //         const currentOrder = this.pos.get_order();
    //         // Clear table data
    //         currentOrder.table = null;
    //         currentOrder.tableId = null;
    //         // Clear all order lines to empty the order widget
    //         while (currentOrder.orderlines.length > 0) {
    //             currentOrder.orderlines.remove(currentOrder.orderlines.at(0));
    //         }
    //         this.pos.showScreen("ProductScreen");
    //     }
    // }

    // selectOrderType(type) {
    //     this.pos.custom_data = { orderType: type };
    //     if (type === "Dine In") {
    //         this.pos.showScreen("FloorScreen");
    //     } else if (type === "Takeaway") {
    //         if (!this.pos.get_order()) {
    //             this.pos.add_new_order();
    //         }
    //         this.pos.showScreen("ProductScreen");
    //     }
    // }
}

registry.category("pos_screens").add("SessionStartDialog", SessionStartDialog);




// import { Component, xml } from "@odoo/owl";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { registry } from "@web/core/registry";

// class SessionStartDialog extends Component {
//     static template = xml`
//         <div class="session-start-dialog o_pop_up">
//             <div class="dialog-content">
//                 <h2>Select Sale Order Type</h2>
//             </div>
//             <div class="dialog-buttons">
//                 <button class="button" t-on-click="() => this.selectOrderType('Dine In')">Dine In</button>
//                 <button class="button" t-on-click="() => this.selectOrderType('Takeaway')">Takeaway</button>
//             </div>
//         </div>
//     `;

//     setup() {
//         this.pos = usePos();
//     }

//     selectOrderType(type) {
//         console.log(`✅ ${type} clicked`);
//         this.pos.custom_data = { orderType: type };

//         if (type === "Dine In") {
//             this.pos.showScreen("FloorScreen");
//         } else if (type === "Takeaway") {
//             if (!this.pos.get_order()) {
//                 this.pos.add_new_order();
//             }
//             this.pos.showScreen("ProductScreen");
//         }
//     }
// }

// registry.category("pos_screens").add("SessionStartDialog", SessionStartDialog);


