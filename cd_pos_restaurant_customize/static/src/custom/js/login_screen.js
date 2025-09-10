/** @odoo-module */
import { LoginScreen } from "@pos_hr/app/login_screen/login_screen";
import { patch } from "@web/core/utils/patch";
import { PosBus } from "@point_of_sale/app/bus/pos_bus_service";
import { useBus, useService } from "@web/core/utils/hooks";
patch(LoginScreen.prototype,{
    async selectCashier(){
        await super.selectCashier(...arguments);
        // PosBus.trigger('start_open_popup_for_sale_type');
             useBus(this.env.bus, 'start_open_popup_for_sale_type');
    }

});