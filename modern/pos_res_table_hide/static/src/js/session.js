/** @odoo-module **/

import { Component, xml, useState, onMounted } from "@odoo/owl";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { registry } from "@web/core/registry";

class SessionStartDialog extends Component {
    static template = xml/* xml */
    `<div class="background-wrapper">
    <div class="session-start-overlay">
        <t t-if="state.loading">
            <div class="loading-container">
                <div class="progress-bar-text">Loading...</div>
            </div>
        </t>
        <t t-else="">
            <div class="branding-header animated-caption">
                <span class="brand-title">Welcome to</span>
                <span class="highlight">Your POS</span>
            </div>
            <div class="pos-welcome-card">
                <h2 class="dialog-title">Start Your Sales Session</h2>
                <div class="dialog-buttons">
                    <button class="button btn-start" t-on-click="proceed">🚀 Start POS</button>
                    <button class="button btn-back" t-on-click="onBackClick">← Back</button>
                </div>
            </div>
        </t>
    </div>
</div>
`;
    
    
    
//     <div class="background-wrapper">
//     <div class="session-start-overlay">
//         <t t-if="state.loading">
//             <div class="loading-container">
//                 <div class="progress-bar-text">Loading...</div>
//             </div>
//         </t>
//         <t t-else="">
//             <div class="brand-caption animated-caption">
//                 <span class="brand-title">Welcome to</span>
//                 <span class="highlight">Your POS</span>
//             </div>
//             <div class="dialog-content">
//                 <h2 class="dialog-title">Start Your Sales Session</h2>
//                 <div class="dialog-buttons">
//                     <button class="button btn-start" t-on-click="proceed"> Start POS</button>
//                     <button class="button btn-back" t-on-click="onBackClick"> Back</button>
//                 </div>
//             </div>
//         </t>
//     </div>
// </div>


    // <div class="session-start-overlay">
    // <t t-if="state.loading">
    //     <div class="loading-container">
    //         <div class="progress-bar-text">Loading...</div>
    //     </div>
    // </t>
    // <t t-else="">
    //     <div class="brand-caption animated-caption">
    //         <span class="brand-title">Welcome to</span>
    //         <span class="highlight">Your POS</span>
    //     </div>
    //     <div class="dialog-content">
    //         <h2 class="dialog-title">Start Your Sales Session</h2>
    //         <div class="dialog-buttons">
    //             <button class="button btn-start" t-on-click="proceed">
    //                 🚀 Start POS
    //             </button>
    //             <button class="button btn-back" t-on-click="onBackClick">
    //                 ← Back
    //             </button>
    //         </div>
    //     </div>
    // </t>
// </div>

        // <div class="session-start-overlay">
        //     <t t-if="state.loading">
        //         <div class="loading-container">
        //             <div class="progress-bar-text">Loading...</div>
        //         </div>
        //     </t>
        //     <t t-else="">
        //         <div class="brand-caption animated-caption">
        //             <span></span><span class="highlight"></span>
        //         </div>
        //         <div class="dialog-content">
        //             <h2></h2>
        //             <div class="dialog-buttons" style="text-align: center;">
        //                 <button class="button btn btn-primary" t-on-click="proceed">
        //                     Start POS
        //                 </button>
        //                 <button class="button btn btn-secondary" t-on-click="onBackClick" style="margin-top: 10px;">
        //                     Back
        //                 </button>
        //             </div>
        //         </div>
        //     </t>
        // </div>
    

    setup() {
        this.pos = usePos();
        this.state = useState({
            loading: true,
        });

        this.ui = this.env.services.ui;
        this.ui.hiddenHeader = true;  // 🔴 Hide the header

        onMounted(async () => {
            await new Promise(resolve => setTimeout(resolve, 1000));
            this.state.loading = false;
        });
    }

    onBackClick() {
        this.pos.closePos();
    }

    proceed() {
        const newOrder = this.pos.add_new_order();
        if (newOrder) {
            newOrder.table = null;

            if (this.pos.config.pos_res_floorscreen_hide) {
                this.pos.showScreen("ProductScreen");
            } else {
                this.pos.showScreen("FloorScreen");
            }
        }
    }
}

registry.category("pos_screens").add("SessionStartDialog", SessionStartDialog);
