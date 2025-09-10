// /** @odoo-module **/
// import { FloorScreen } from "@pos_restaurant/app/floor_screen/floor_screen";
// import { patch } from "@web/core/utils/patch";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// // import { onMounted, useRef } from "@odoo/owl";
// import { useBus, useService } from "@web/core/utils/hooks";
// import { PosBus } from "@point_of_sale/app/bus/pos_bus_service";
// import { ConfirmPopup } from "@point_of_sale/app/utils/confirm_popup/confirm_popup";

// patch(FloorScreen.prototype, {
//     // setup() {
//     //     super.setup?.();
//     //     this.pos = usePos();
//     //      this.popup = useService("popup");
//     //      useBus(PosBus, 'start_open_popup_for_sale_type', this.open_popup_for_sale_type);
//     // },
//       setup() {
//         super.setup();  // ✅ Always synchronous
//          this.pos = usePos();
//         useBus(PosBus, 'start_open_popup_for_sale_type', this.open_popup_for_sale_type.bind(this));
//     },
//     // async setup() {
//     //     await super.setup();
//     //     useBus(PosBus, 'start_open_popup_for_sale_type', this.open_popup_for_sale_type);
//     //     // await this.open_popup_for_sale_type();
//     // },
//     async onMounted() {
//         if ((this.pos && !this.pos.get_order()) || (this.pos && this.pos.get_order() && this.pos.get_order().finalized)) {
//             await this.open_popup_for_sale_type();
//             return false;
//         }
//         if (this.pos && this.pos.get_order() && !this.pos.get_order().table) {
//             this.pos.transfer_order_to_different_table();
//         }
//     },

//      async open_popup_for_sale_type() {
//                 const selected_cashier = this.pos.get_cashier();
//                 if (selected_cashier && selected_cashier.id && (!this.pos.get_order() || (this.pos.get_order() && this.pos.get_order().finalized))) {
//                     const { confirmed } = await this.popup.add(ConfirmPopup);
//                     //  const { confirmed } = await Gui.showPopup('SaleTypeWidget');
//                     if (confirmed) {
//                         var saletype_id = this.pos.selected_sale_type_id;

//                         const saletype_partner_id = this.pos.get_sale_order_type_record(saletype_id).partner_id[0];
//                         const partner = this.pos.db.get_partner_by_id(saletype_partner_id);
//                         this.pos.partner_id = partner;

//                         const saletype_name = this.pos.get_sale_order_type_name(saletype_id);
//                         const options = { 'is_not_dinein': false };
//                         const order = this.pos.add_new_order(options);
//                         order.set_sale_order_type_id(saletype_id);
//                         const saletypeid = this.pos.get_sale_order_type_record(saletype_id);
//                         // if(saletype_name != 'Dine-in'){
//                         if(!saletypeid.show_select_table_btn){
//                             if (order.pos && order.pos.table){
//                                 order.pos.table = null;
//                                 order.table = null;
//                             }
//                             this.pos.table = null;
//                         }

//                         this.showScreen('ProductScreen');
//                     } else {
//                         return false;
//                     }
//                 } else {
//                     return false;
//                 }
//             }

// });

/** @odoo-module **/
// import { FloorScreen } from "@pos_restaurant/app/floor_screen/floor_screen";
// import { patch } from "@web/core/utils/patch";
// import { usePos } from "@point_of_sale/app/store/pos_hook";
// import { useBus, useService } from "@web/core/utils/hooks";
// import { PosBus } from "@point_of_sale/app/bus/pos_bus_service";
// import { ConfirmPopup } from "@point_of_sale/app/utils/confirm_popup/confirm_popup";
// import { SaleTypeWidget } from "./SaleTypeWidget";

// patch(FloorScreen.prototype, {
//     setup() {
//         super.setup();
//         this.pos = usePos();
//         this.popup = useService("popup");
//         // Use this.env.bus instead of PosBus, or ensure PosBus is a proper EventBus
//         useBus(this.env.bus, 'start_open_popup_for_sale_type', this.open_popup_for_sale_type.bind(this));
//     },

//     async onMounted() {
//         const order = this.pos.get_order();
//         if (!order || order.finalized) {
//             await this.open_popup_for_sale_type();
//         } else if (!order.table) {
//             this.pos.transfer_order_to_different_table();
//         }
//     },

//     async open_popup_for_sale_type() {
//         const selected_cashier = this.pos.get_cashier();
//         if (!selected_cashier?.id || (this.pos.get_order() && !this.pos.get_order().finalized)) return;

//         const { confirmed } = await this.popup.add(SaleTypeWidget);
//         // , {
//         //     title: "Sale Type",
//         //     body: "Please confirm your sale type.",
//         // });

//         if (confirmed) {

//             const saletype_id = this.pos.selected_sale_type_id;
//             const saletype_record = this.pos.get_sale_order_type_record(saletype_id);
//             const partner_id = saletype_record.partner_id?.[0];

//             if (partner_id) {
//                 const partner = this.pos.db.get_partner_by_id(partner_id);
//                 this.pos.partner_id = partner;
//             }

//             const order = this.pos.add_new_order({ is_not_dinein: false });
//             order.set_sale_order_type_id(saletype_id);

//             if (!saletype_record.show_select_table_btn) {
//                 if (order.pos?.table) {
//                     order.pos.table = null;
//                     order.table = null;
//                 }
//                 this.pos.table = null;
//             }

//             this.showScreen('ProductScreen');
//         }
//     },

//     _onSelectTable(event) {
//         super._onSelectTable(event);

//         const selected_sale_type_id = this.pos.selected_sale_type_id;
//         const saleType = this.env.pos.get_sale_order_type_record(selected_sale_type_id);

//         if (saleType && !saleType.show_select_table_btn) {
//             const order = this.pos.get_order();
//             if (order && order.pos?.table) {
//                 order.pos.table = null;
//                 order.table = null;
//             }

//             // Optional: Notify others that the table was cleared
//             posbus.trigger('table-set');
//         }
//     },

// });

/** @odoo-module **/
import { FloorScreen } from "@pos_restaurant/app/floor_screen/floor_screen";
import { patch } from "@web/core/utils/patch";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { useBus, useService } from "@web/core/utils/hooks";
import { ConfirmPopup } from "@point_of_sale/app/utils/confirm_popup/confirm_popup";
import { SaleTypeWidget } from "./SaleTypeWidget";

patch(FloorScreen.prototype, {
    setup() {
        super.setup();
        this.pos = usePos();
        this.popup = useService("popup");
        useBus(this.env.bus, 'start_open_popup_for_sale_type', this.open_popup_for_sale_type.bind(this));
    },

    async onMounted() {
        const order = this.pos.get_order();

        // Always ensure variables are available first
        this.saletype_id = null;
        await this.open_popup_for_sale_type();
        console.log('order', order)
        if (!order || order.finalized) {
            await this.open_popup_for_sale_type();
        } else if (!order.table) {
            this.pos.transfer_order_to_different_table();
        }
    },
    async open_popup_for_sale_type() {
        const selected_cashier = this.pos.get_cashier();
        console.log('selected_cashier', selected_cashier);

        if (!selected_cashier?.id || (this.pos.get_order() && !this.pos.get_order().finalized)) return;

        const { confirmed } = await this.popup.add(SaleTypeWidget, {
            title: "Select Sale Type",
        });

        

        if (confirmed) {
            // ✅ Declare saletype_id BEFORE using it
            const saletype_id = this.pos.selected_sale_type_id;
            console.log('saletype_id', saletype_id);
             

            const saletype_record = this.pos.get_sale_order_type_record(saletype_id);
            const partner_id = saletype_record.partner_id?.[0];

            if (partner_id) {
                const partner = this.pos.db.get_partner_by_id(partner_id);
                this.pos.partner_id = partner;
            }

            const order = this.pos.add_new_order({ is_not_dinein: false });
            order.set_sale_order_type_id(saletype_id);

            if (!saletype_record.show_select_table_btn) {
                if (order.pos?.table) {
                    order.pos.table = null;
                    order.table = null;
                }
                this.pos.table = null;
            }

            this.pos.showScreen('ProductScreen');
        }
    },


    // async open_popup_for_sale_type() {
    //     const selected_cashier = this.pos.get_cashier();
    //     console.log('selected_cashier',selected_cashier)
    //     if (!selected_cashier?.id || (this.pos.get_order() && !this.pos.get_order().finalized)) return;

    //     const { confirmed } = await this.popup.add(SaleTypeWidget, {
    //         title: "Select Sale Type",

    //     });


    //     if (confirmed) {
    //          console.log('saletype_id',saletype_id)
    //         const saletype_id = this.pos.selected_sale_type_id;
    //         console.log('saletype_id',saletype_id)
    //         const saletype_record = this.pos.get_sale_order_type_record(saletype_id);
    //         const partner_id = saletype_record.partner_id?.[0];

    //         if (partner_id) {
    //             const partner = this.pos.db.get_partner_by_id(partner_id);
    //             this.pos.partner_id = partner;
    //         }

    //         const order = this.pos.add_new_order({ is_not_dinein: false });
    //         order.set_sale_order_type_id(saletype_id);

    //         if (!saletype_record.show_select_table_btn) {
    //             if (order.pos?.table) {
    //                 order.pos.table = null;
    //                 order.table = null;
    //             }
    //             this.pos.table = null;
    //         }

    //         this.showScreen('ProductScreen');
    //     }
    // },
    async getPayload() {
        return {
            saleTypeId: this.state.sale_order_type_id,
        };
    },


    _onSelectTable(event) {
        super._onSelectTable(event);
        const selected_sale_type_id = this.pos.selected_sale_type_id;
        const saleType = this.pos.get_sale_order_type_record(selected_sale_type_id);

        if (saleType && !saleType.show_select_table_btn) {
            const order = this.pos.get_order();
            if (order && order.pos?.table) {
                order.pos.table = null;
                order.table = null;
            }
            this.env.bus.trigger('table-set');
        }
    },
});