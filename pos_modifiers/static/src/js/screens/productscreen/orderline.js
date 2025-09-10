
/** @odoo-module **/
// import { Orderline } from "@point_of_sale/app/generic_components/orderline/orderline";
// import { registry } from "@web/core/registry";

// export class Lineorderline extends Orderline {
//     static props = {
//         ...Orderline.props,
//     };

//     setup() {
//         super.setup();

//         // Check if line has parent_line_id
//         this.modifier = !!this.props.line.parent_line_id;

//         // Log the values for debugging
//         console.log("Lineorderline initialized");
//         console.log("Product:", this.props.line.productName);
//         console.log("Parent Line ID:", this.props.line.parent_line_id);
//         console.log("Is Modifier:", this.modifier);
//     }
// }
// registry.category("components").add("Orderline", Lineorderline);


// import { Orderline } from "@point_of_sale/app/generic_components/orderline/orderline";

// export class Lineorderline extends Orderline{
//     static props={
//         ...Orderline.props,
//         modifier: Boolean(this.props.line.parent_line_id),
//     }
// }
// // import { Registries } from "@point_of_sale/app/registry"; // Correct registry source
// import { patch } from "@web/core/utils/patch";

// patch(Orderline.prototype, {
    /**
     * Add 'modifier' class if the line has a parent_line_id.
//      */
//     // get addedClasses() {
//     //     const res = super.addedClasses;
//     //     console.log('[Modifier] addedClasses before patch:', res);
//     //     return {
//     //         ...res,
//     //         modifier: Boolean(this.props.line.parent_line_id),
//     //     };
//     // }
//     get addedClasses() {
//         const res = {
//             ...super.addedClasses,
//             modifier: Boolean(this.props.line.parent_line_id),
//         };
//         console.log('[Modifier] Final addedClasses:', res);
//         return res;
//     }

// });


// import { ColumnProgress } from "@web/views/view_components/column_progress";


// export class MailColumnProgress extends ColumnProgress {
//     static props = {
//         ...ColumnProgress.props,
//         aggregateOn: { type: Object, optional: true },
//     };
//     static template = "mail.ColumnProgress";


// import { Orderline } from "@point_of_sale/app/generic_components/orderline/orderline";
// import { registry } from "@web/core/registry";

// const PizzaModifiersOrderline = (Orderline) =>
//     class extends Orderline {
//         /**
//          * Add 'modifier' class if the line has a parent_line_id.
//          */
//         get addedClasses() {
//             const res = super.addedClasses;
//             console.log('res',res)
//             return {
//                 ...res,
//                 modifier: integer(this.props.line.parent_line_id),
//             };
//         }
//     };


// registry.Component.extend(Orderline, PizzaModifiersOrderline);

// import { Component } from "@odoo/owl";
// import { onMounted, onWillStart } from "@odoo/owl";

// export class Orderline extends Component {
//     static template = "point_of_sale.Orderline";

//     static props = {
//         // existing props…
//         class:      { type: Object, optional: true },
//         slots:      { type: Object, optional: true },

//         // The whole `line` object—but now with our extra keys
//         line: {
//             type: Object,
//             shape: {
//                 productName:   String,
//                 price:         String,
//                 qty:           String,
//                 unit:          { type: String, optional: true },
//                 unitPrice:     String,
//                 discount:      { type: String, optional: true },
//                 comboParent:   { type: String, optional: true },
//                 oldUnitPrice:  { type: String, optional: true },
//                 customerNote:  { type: String, optional: true },
//                 internalNote:  { type: String, optional: true },
//                 attributes:    { type: Array,  optional: true },

//                 // **New** fields you want on the orderline:
//                 parent_line_id: { type: Number, optional: true },
//                 portion:        { type: Number, optional: true },

//                 // allow anything else too
//                 "*": true,
//             },
//         },

//         // **New top-level prop** for your component
//         highlight: { type: Boolean, optional: true },
//     };

//     static defaultProps = {
//         class:    {},
//         highlight: false,           // default for our new prop
//         // note: you don't need a default for `line` since it's always passed
//     };

//     setup() {
//         super.setup();
//         // Log props for debugging
//         console.log('[PizzaModifiers] Orderline props:', this.props);
//     }
// }

// odoo.define('pizza_modifiers.Orderline', function(require) {
//     'use strict';

//     const Orderline = require('point_of_sale.Orderline');
//     const Registries = require('point_of_sale.Registries');

//     const PizzaModifiersOrderline = Orderline =>
//         class extends Orderline {
//             /**
//              * @override
//              */
//             get addedClasses() {
//                 const res = super.addedClasses;
//                 Object.assign(res, {
//                     modifier: this.props.line.parent_line_id,
//                 });
//                 return res;
//             }
//         };

//     Registries.Component.extend(Orderline, PizzaModifiersOrderline);

//     return Orderline;
// });
