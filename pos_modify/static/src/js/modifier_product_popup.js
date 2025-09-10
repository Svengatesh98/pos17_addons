/** @odoo-module */
import { AbstractAwaitablePopup } from "@point_of_sale/app/popup/abstract_awaitable_popup";
import { useState } from "@odoo/owl";
import { _t } from "@web/core/l10n/translation";
import { ProductCard } from "@point_of_sale/app/generic_components/product_card/product_card";


export class CrossProduct extends AbstractAwaitablePopup {
    static template = "pos_modify.CrossProduct";
    static components = { ProductCard };

    static defaultProps = {
        closePopup: _t("Cancel"),
        confirmPopup: _t("Confirm"),
        title: _t("Cross Selling Products"),
        product: [],
        mainProduct: null,
    };

    setup() {
        super.setup();

        const rawProducts = this.props.product || [];

        // ✅ Group modifier products by modifier group
        const grouped = {};
        for (const p of rawProducts) {
            const groupName = p.modifier_name || 'Other';
            if (!grouped[groupName]) {
                grouped[groupName] = [];
            }
            grouped[groupName].push({ ...p });
        }

        const groups = Object.entries(grouped).map(([modifier_name, products]) => {
            const parent_product_name = products[0]?.parent_product_name || 'Unknown Parent';
            return {
                modifier_name,
                parent_product_name,
                products,
            };
        });

        this.state = useState({ groups });

        console.log("✅ Grouped Modifier Products:", this.state.groups);
    }

    toggleSelection(productId) {
        for (const group of this.state.groups) {
            const product = group.products.find(p => p.id === productId);
            if (product) {
                product.selected = !product.selected;
                console.log("🔁 Toggled selection:", product.name, "->", product.selected);
                break;
            }
        }
    } 

    async confirm() {
        const order = this.env.services.pos.get_order();

        
   

        // ✅ Add the main product
        order.add_product(this.props.mainProduct);
        const parentLine = order.get_selected_orderline();

        console.log("✅ Main product added:", parentLine.product.display_name, parentLine.uuid);

        const selectedModifiers = [];

        for (const group of this.state.groups) {
            for (const p of group.products) {
                if (!p.selected) continue;

                const modifier = this.env.services.pos.db.product_by_id[p.id];
                if (!modifier) continue;
                console.log('modifier',modifier)

                //✅ Add modifier product with extras (parent UID)
                order.add_product(modifier, {
                    quantity: 1,
                    price: p.price || 0,
                    extras: {
                        modifier_parent_uid: parentLine.cid,
                        is_modifier: true,  // Optional for visual flags
                    },
                });

                const modifierLine = order.get_selected_orderline();

                // ✅ Push modifier summary for printing and export
                selectedModifiers.push({
                    id: p.id,
                    name: p.name,
                    qty: 1,
                    price: p.price || 0,
                    modifier_name: group.modifier_name,
                    parent_uuid: parentLine.product.id,
                    line_uid: modifierLine?.uid,
                });

                console.log("➕ Modifier added:", modifierLine.product.display_name, "↪ Parent UID:", parentLine.cid);
            }
        }

        // ✅ Assign all selected modifiers to the parent orderline
        if (parentLine && selectedModifiers.length) {
            parentLine.set_modifier_lines(selectedModifiers);
            console.log("🧾 Modifiers attached to parent line:", selectedModifiers);
        }

        return super.confirm();
    }
}

// export class CrossProduct extends AbstractAwaitablePopup {
//     static template = "pos_modify.CrossProduct";
//     static components = { ProductCard };

//     static defaultProps = {
//         closePopup: _t("Cancel"),
//         confirmPopup: _t("Confirm"),
//         title: _t("Cross Selling Products"),
//         product: [],
//         mainProduct: null, // Main product to be added first
//     };

//     setup() {
//         super.setup();

//         const rawProducts = this.props.product || [];

//         // Group products by modifier_name
//         const grouped = {};
//         for (const p of rawProducts) {
//             const groupName = p.modifier_name || 'Other';
//             if (!grouped[groupName]) {
//                 grouped[groupName] = [];
//             }
//             grouped[groupName].push({ ...p });
//         }


//         const groups = Object.entries(grouped).map(([modifier_name, products]) => {
//             const parent_product_name = products[0]?.parent_product_name || 'Unknown Parent'; // Retrieve parent product name
//             return {
//                 modifier_name,
//                 parent_product_name,
//                 products,
//             };
//         });
//         // this.props.parent_product_name = groups[0]?.parent_product_name; 

//         // Reactive state
//         this.state = useState({ groups });

//         console.log("Grouped Modifier Products:", this.state.groups);
//     }

//     toggleSelection(productId) {
//         for (const group of this.state.groups) {
//             const product = group.products.find(p => p.id === productId);
//             if (product) {
//                 product.selected = !product.selected;
//                 console.log("🔁 Toggled selection for:", product.name, "->", product.selected);
//                 break;
//             }
//         }
//     }






//     async confirm() {
//         const order = this.env.services.pos.get_order();

//         // ✅ Add the main product
//         order.add_product(this.props.mainProduct);
//         const parentLine = order.get_selected_orderline();

//         console.log("✅ Main product added:", parentLine.product.display_name, parentLine.uuid);

//         const selectedModifiers = [];

//         for (const group of this.state.groups) {
//             for (const p of group.products) {
//                 if (p.selected) {
//                     const modifier = this.env.services.pos.db.product_by_id[p.id];
//                     console.log('mo', modifier)
//                     if (!modifier) continue;

//                     order.add_product(modifier, {
//                         quantity: 1,
//                         price: p.price || 0,
//                     });

//                     const line = order.get_selected_orderline();
//                     line.modifier_parent_uid = parentLine?.uuid;
//                     // line.modifier_parent_id = parentLine.product.id;


//                     selectedModifiers.push({
//                         id: p.id,
//                         name: p.name,
//                         qty: 1,
//                         price: p.price || 0,
//                         modifier_name: group.modifier_name,
//                     });

//                     console.log("➕ Modifier added:", line.product.display_name, "↪ parent:", line.modifier_parent_uid);
//                 }
//             }
//         }

//         // 🔑 Assign modifiers to parent line for rendering only
//         parentLine.selected_modifiers = selectedModifiers;

//         console.log("🧾 Modifiers on main line:", parentLine.selected_modifiers);

//         return super.confirm();
//     }


  

// }
////////////////////////===============================================================
//   async confirm() {
//     const order = this.env.services.pos.get_order();

//     // ✅ Add the main product
//     order.add_product(this.props.mainProduct);
//     const parentLine = order.get_selected_orderline();

//     if (!parentLine) {
//         console.error("❌ Failed to get parent line after adding product.");
//         return;
//     }

//     console.log("✅ Main product added:", parentLine.product.display_name, parentLine.uuid);

//     const selectedModifiers = [];

//     for (const group of this.state.groups) {
//         for (const p of group.products) {
//             if (p.selected) {
//                 const modifier = this.env.services.pos.db.product_by_id[p.id];
//                 if (!modifier) {
//                     console.warn(`⚠️ Modifier ID ${p.id} not found in DB`);
//                     continue;
//                 }

//                 // ✅ Use patched utility to add child line
//                 // const line = order.add_modifier_line(parentLine, p.id, p.price || 0);

//                 console.log('line',line)

//                 if (!line) {
//                     console.warn(`⚠️ Could not create orderline for modifier: ${p.name}`);
//                     continue;
//                 }

//                 selectedModifiers.push({
//                     id: p.id,
//                     name: p.name,
//                     qty: 1,
//                     price: p.price || 0,
//                     modifier_name: group.modifier_name,
//                 });

//                 console.log("➕ Modifier added:", line.product.display_name, "↪ parent tmpl_id:", line.modifier_parent_id);
//             }
//         }
//     }

//     // 🧾 Attach modifiers summary to main line
//     parentLine.selected_modifiers = selectedModifiers;

//     console.log("🧾 Final modifier list for parent:", selectedModifiers);

//     return super.confirm();
// }
// async confirm() {
//     const order = this.env.services.pos.get_order();

//     // ✅ Add main product first
//     order.add_product(this.props.mainProduct);
//     const parentLine = order.get_selected_orderline();
//     console.log("✅ Main product added:", parentLine.product.display_name);

//     // ✅ Add selected modifier products
//     for (const group of this.state.groups) {
//         for (const p of group.products) {
//             if (p.selected) {
//                 const modifier = this.env.services.pos.db.product_by_id[p.id];
//                 if (!modifier) continue;

//                 order.add_product(modifier);
//                 const line = order.get_selected_orderline();
//                 line.modifier_parent_id = parentLine?.uuid;
//                 console.log("➕ Modifier added:", line.product.display_name,
//                     "↪ parent:", line.modifier_parent_id);
//             }
//         }
//     }

//     return super.confirm();
// }
// import { AbstractAwaitablePopup } from "@point_of_sale/app/popup/abstract_awaitable_popup";
// import { _t } from "@web/core/l10n/translation";
// import { useState } from "@odoo/owl";
// import { ProductCard } from "@point_of_sale/app/generic_components/product_card/product_card";

// export class CrossProduct extends AbstractAwaitablePopup {
//     static template = "pos_modify.CrossProduct";
//     static components = { ProductCard };
//     static defaultProps = {
//         closePopup: _t("Cancel"),
//         confirmPopup: _t("Confirm"),
//         title: _t("Cross Selling Products"),
//         product: [],
//         mainProduct: null, // Main product to be added first
//     };

//     setup() {
//         super.setup();
//         this.state = useState({
//             products: this.props.product.map(p => ({ ...p })), // make products reactive
//         });
//         console.log('this.state',this.state)
//     }

//     toggleSelection(productId) {
//         const product = this.state.products.find(p => p.id === productId);
//         if (product) {
//             product.selected = !product.selected;
//             console.log("🔁 Toggled selection for:", product.name, "->", product.selected);
//         }
//     }
//     async confirm() {
//         const order = this.env.services.pos.get_order();

//         // Add main product
//         order.add_product(this.props.mainProduct);
//         const parentLine = order.get_selected_orderline();
//         console.log("Main product added id:", parentLine.product.id);
//         console.log("Main product added id:", parentLine);
//         // Add selected modifier products
//         for (const p of this.state.products) {
//             if (p.selected) {
//                 const modifier = this.env.services.pos.db.product_by_id[p.id];
//                 if (!modifier) continue;
//                 console.log("Modifier added id:", modifier);

//                 order.add_product(modifier);
//                 const line = order.get_selected_orderline();
//                 console.log("Modifier added id:", line.product.id);
//                 line.modifier_parent_id = parentLine.uuid;  // ✅ This works now if patch is applied
//                 console.log("line.modifier_parent_id =", line.modifier_parent_id);
//             }
//         }
//         return super.confirm();
//     }
// }
// const order = this.env.services.pos.get_order();
// const db = this.env.services.pos.db;

// // Add main product
// const mainProduct = this.props.mainProduct;
// order.add_product(mainProduct);

// const parentLine = order.get_selected_orderline();
// console.log("🟢 Main product added:", parentLine);
// console.log("🟢 Main product added:", parentLine?.product?.display_name);
// console.log("🟢 Main product added:", parentLine?.product?.id);

// // Add selected cross products'
// for (const p of this.state.products) {
//     if (p.selected) {
//         const product = db.product_by_id[p.id];
//           console.log(" Product not found in POS DB:", p.id);
//         if (!product) {
//             console.warn("❌ Product not found in POS DB:", p.id);
//             continue;
//         }
//         order.add_product(product);
//         const line = order.get_selected_orderline();

//         console.log('line',line)
//         if (line && parentLine) {
//             line.modifier_parent_id = parentLine.uid;  // 👈 Your custom field here
//         }
//  console.log(' line.modifier_parent_id', line.modifier_parent_id)
//     }
// }



// async confirm() {
//     const order = this.env.services.pos.get_order();
//     const db = this.env.services.pos.db;
//     console.log('db',db)

//     // Add main product first
//     const mainProduct = this.props.mainProduct;
//     const parentLine = order.add_product(mainProduct);
//     console.log("🟢 Main product added:", mainProduct.display_name);

//     // Add cross-sell products
//     for (const p of this.state.products) {
//         if (p.selected) {
//             const product = db.product_by_id[p.id];
//             if (!product) {
//                 console.warn("❌ Product not found in POS DB:", p.id);
//                 continue;
//             }
//             const line = order.add_product(product);
//             line.set({ combo_parent_id: parentLine?.uid }); // Link to main product line
//             console.log("➕ Cross product added:", product.display_name);
//         }
//     }

//     return super.confirm();
// }



// import { AbstractAwaitablePopup } from "@point_of_sale/app/popup/abstract_awaitable_popup";
// import { _t } from "@web/core/l10n/translation";
// import { useState } from "@odoo/owl";

// export class CrossProduct extends AbstractAwaitablePopup {
//     static template = "pos_modify.CrossProduct";

//     static defaultProps = {
//         closePopup: _t("Cancel"),
//         confirmPopup: _t("Confirm"),
//         title: _t("Cross Selling Products"),
//         product: [],
//         mainProduct: null,
//     };

//     setup() {
//         super.setup();
//         this.state = useState({
//             products: this.props.product.map(p => ({ ...p })),
//         });

//         console.log("🧩 CrossProduct Popup Initialized");
//         console.log("📦 Main Product:", this.props.mainProduct);
//         console.log("🧮 Modifier Candidates:", this.state.products);
//     }

//     toggleSelection(productId) {
//         const product = this.state.products.find(p => p.id === productId);
//         if (product) {
//             product.selected = !product.selected;
//             console.log(`🔁 Toggled selection for: ${product.name}, Selected: ${product.selected}`);
//         }
//     }

//     async confirm() {
//         const order = this.env.services.pos.get_order();
//         const db = this.env.services.pos.db;

//         console.log("✅ Confirm clicked. Adding main + selected modifiers to order.");
//         console.log("🛒 Adding main product:", this.props.mainProduct);

//         const mainProduct = this.props.mainProduct;
//         console.log('mainProduct',mainProduct)
//         const parentLine = order.add_product(mainProduct);

//         for (const p of this.state.products) {
//             if (p.selected) {
//                 const product = this.pos.product_by_id[p.id]
//                 console.log('product======================>',product)
//                 if (!product) {
//                     console.warn("❌ Product not found in POS DB:", p.id);
//                     continue;
//                 }

//                 const line = order.add_product(product);
//                 line.set({ combo_parent_id: parentLine.uid });

//                 console.log(`➕ Added modifier product: ${product.display_name} [Parent Line UID: ${parentLine.uid}]`);
//             }
//         }

//         return super.confirm();
//     }
// }


// ------------------------------------------------------------------------------------------------------------------------

// import { AbstractAwaitablePopup } from "@point_of_sale/app/popup/abstract_awaitable_popup";
// import { _t } from "@web/core/l10n/translation";
// import { useState } from "@odoo/owl";

// export class CrossProduct extends AbstractAwaitablePopup {
//     static template = "pos_modify.CrossProduct";

//     static defaultProps = {
//         closePopup: _t("Cancel"),
//         confirmPopup: _t("Confirm"),
//         title: _t("Cross Selling Products"),
//         product: [],           // cross products list
//         mainProduct: null,     // the product originally clicked
//     };

//     setup() {
//         super.setup();
//         // Make a reactive copy of products so UI updates when selected
//         this.state = useState({
//             products: this.props.product.map(p => ({ ...p })),
//         });
//     }

//     async confirm() {
//         const order = this.env.services.pos.get_order();

//         // Optional: skip main product if tracking is required
//         const mainProduct = this.props.mainProduct;
//         if (mainProduct.tracking && mainProduct.tracking !== 'none') {
//             await this.showPopup("ErrorPopup", {
//                 title: _t("Lot/Serial Not Supported"),
//                 body: _t("This product requires lot or serial tracking and cannot be added automatically."),
//             });
//             return;
//         }

//         // Add selected cross-selling products
//         for (const p of this.state.products) {
//             if (p.selected) {
//                 const product = this.env.services.pos.db.product_by_id[p.id];
//                 if (!product) continue;
//                 if (product.tracking && product.tracking !== 'none') {
//                     // optionally skip tracked products
//                     continue;
//                 }
//                 order.add_product(product);
//             }
//         }

//         // Let patched PosStore add main product
//         return super.confirm();
//     }

//     toggleSelection(productId) {
//         const product = this.state.products.find(p => p.id === productId);
//         if (product) {
//             product.selected = !product.selected;
//         }

//         console.log('product',product)
//     }
// }


// -------------------------------------------------------------------------------------------------------------------------