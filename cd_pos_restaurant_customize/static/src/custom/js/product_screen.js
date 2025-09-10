
/** @odoo-module **/
import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { patch } from "@web/core/utils/patch";
import { usePos } from "@point_of_sale/app/store/pos_hook";
patch(ProductScreen.prototype, {

    setup() {
        super.setup?.();

        this.pos = usePos();


    },
    async _updateSelectedOrderline(event) {
        const selectedLine = this.currentOrder.get_selected_orderline();
        const order = this.pos.get_order();
        const allOrderLines = order.get_orderlines();

        for (const line of allOrderLines) {
            if (selectedLine && line.parent_line_id === selectedLine.id) {
                order.remove_orderline(line);
            }
        }
        super._updateSelectedOrderline(event);
    },
    async _onClickPay() {
        // var saletype_id = this.pos.get_order().get_sale_order_type_id()
        // // const saletype_name = this.pos.get_sale_order_type_name(saletype_id);
        // const saletypeid = this.pos.get_sale_order_type_record(saletype_id);

        const saletype_id = this.pos.get_order().get_sale_order_type_id();
        const saletypeid = this.pos.get_sale_order_type_record(saletype_id);

        if (saletypeid) {
            console.log("Selected Sale Type:", saletypeid.name);
        }


        if (!this.pos.get_order().table && saletypeid.show_select_table_btn) {
            const { confirmed } = await this.showPopup('ErrorPopup', {
                title: _t('Table not selected yet'),
                body: _t('first select the table after then further order continue'),
                cancelText: _lt('Disard'),
                confirmText: _lt('Select Table'),
            });
            if (confirmed) {
                return true
            }
        }
        if (!this.pos.get_order().get_sale_order_type_id()) {
            const selected = await this.showPopup('SaleTypeWidget');
            if (selected) {
                return true
            } else {
                return false
            }
        }
        if (!this.pos.get_order().get_client()) {
            const { confirmed } = await this.showPopup('ConfirmPopup', {
                title: _lt('Customer Selection Required'),
                body: _lt(`To proceed with the order, please select a customer.`),
                cancelText: _lt('Disard'),
                confirmText: _lt('Select Customer'),
            });
            if (confirmed) {
                this._onClickCustomer();
            } else {
                return false;
            }
        }
        super._onClickPay();
    }

});