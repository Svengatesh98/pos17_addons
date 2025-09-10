/** @odoo-module **/
import { FloorScreen } from "@pos_restaurant/app/floor_screen/floor_screen";
import { patch } from "@web/core/utils/patch";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { Component, xml, useState, onMounted } from "@odoo/owl";

patch(FloorScreen.prototype, {
    setup() {
        this.pos = usePos;
    },
    async onMounted() {
        if ((this.pos && !this.pos.get_order()) || (this.pos && this.pos.get_order() && this.pos.get_order().finalized)) {
            await this.open_popup_for_sale_type();
            return false;
        }
          if (this.pos && this.pos.get_order() && !this.pos.get_order().table){
                    this.pos.transfer_order_to_different_table();
                }
                super.mounted();

    }

});
