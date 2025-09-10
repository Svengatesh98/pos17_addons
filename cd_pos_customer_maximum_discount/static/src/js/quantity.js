/** @odoo-module **/

import { OrderWidget } from "@point_of_sale/app/generic_components/order_widget/order_widget";
import { patch } from "@web/core/utils/patch";

patch(OrderWidget.prototype, {
    get ItemCount(){
        return this.props.lines.length
     },
    get TotalQuantity() {
        let totalQuantity = 0;
        this.props.lines.forEach(line => {
            totalQuantity += line.quantity;
        });
        console.log('Total Quantity:', totalQuantity);
        return totalQuantity;
    },
    get totalDiscount() {
        let totalDiscount = 0;
        this.props.lines.forEach(line=>{
            totalDiscount+=line.discount;
        })
        return totalDiscount;
    }, 
});

