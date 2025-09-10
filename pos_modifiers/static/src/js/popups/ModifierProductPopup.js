/** @odoo-module */

import { useState } from "@odoo/owl";
import { AbstractAwaitablePopup } from "@point_of_sale/app/popup/abstract_awaitable_popup";
import { _t } from "@web/core/l10n/translation";
import { usePos } from "@point_of_sale/app/store/pos_hook";

export class ModifierProductPopup extends AbstractAwaitablePopup {
    static template = "ModifierProductPopup";
    static defaultProps = {
        confirmText: _t("Add"),
        cancelText: _t("Cancel"),
        title: _t("Select Modifiers"),
        body: "",
    };

    setup() {
        super.setup();
        this.pos = usePos();
        this.state = useState({
            modifiersList: [],
            selectedPortion: null,
        });
    }

    // mounted() {
    //     // Initialize any map functionality here if needed
    // }

    selectPizzaPortionArea(event) {
        const portionElement = event.currentTarget;
        const totalPortion = portionElement.dataset.totalPortion;
        const portionNo = portionElement.dataset.portionNo;
        const portionLabel = portionElement.dataset.label;

        this.state.selectedPortion = {
            totalPortion,
            portionNo,
            label: portionLabel,
        };

        // Update selected state in UI
        const portionContainer = portionElement.closest('.portion-modifier');
        portionContainer.querySelectorAll('.selected').forEach(el => el.classList.remove('selected'));
        
        if (this.state.modifiersList.length) {
            this.state.modifiersList.forEach(modifier => {
                if (portionNo === modifier.portionNo && totalPortion === modifier.totalPortion) {
                    const selector = `article[data-product-id="${modifier.product}"][data-attribute-value-name="${modifier.attributeValue}"]`;
                    portionContainer.querySelector(selector)?.classList.add('selected');
                }
            });
        }
    }

    updateModifierCartView() {
        const newModifiersList = this.state.modifiersList.map(modifier => {
            const product = this.pos.db.get_product_by_id(modifier.product);
            return {
                product,
                attributeValue: modifier.attributeValue,
                portionName: modifier.extras?.portion,
                quantity: 1,
                priceExtra: modifier.priceExtra,
            };
        });

        return newModifiersList;
    }

    selectExtraModifier(event) {
        const selectedElement = event.currentTarget;
        const portionModifier = selectedElement.closest('.portion-modifier');
        
        // Update UI selection
        selectedElement.parentElement.querySelectorAll('.selected').forEach(el => el.classList.remove('selected'));
        selectedElement.classList.add('selected');

        const extras = {};
        let quantity = 1;
        let portionNo = null;
        let totalPortion = null;

        if (portionModifier) {
            portionNo = portionModifier.dataset.portionNo;
            if (portionNo) {
                extras.portion = portionModifier.dataset.label;
            }
            
            totalPortion = portionModifier.dataset.totalPortion;
            if (totalPortion && portionNo !== "full") {
                quantity = 1 / parseInt(totalPortion);
            }
        }

        const productId = selectedElement.dataset.productId;
        const attributeValue = selectedElement.dataset.attributeValueName;
        const priceExtra = parseFloat(selectedElement.dataset.attributePriceExtra);

        const existingIndex = this.state.modifiersList.findIndex(modifier => 
            modifier.product === productId && 
            modifier.portionNo === portionNo && 
            modifier.totalPortion === totalPortion
        );

        const newModifier = {
            product: productId,
            attributeValue,
            priceExtra,
            quantity,
            portionNo,
            extras,
            totalPortion,
        };

        if (existingIndex >= 0) {
            this.state.modifiersList[existingIndex] = newModifier;
        } else {
            this.state.modifiersList.push(newModifier);
        }

        this.render();
    }

    selectModifiedPizzaPortion(event) {
        const portionContainer = event.currentTarget.closest('.modifier-product-popup');
        portionContainer.querySelector('.modifiers-by-portion').classList.toggle('d-none');
        const icon = event.currentTarget.querySelector('i');
        icon.classList.toggle('fa-plus-circle');
        icon.classList.toggle('fa-minus-circle');
    }

    getPayload() {
        return this.state.modifiersList.map(modifier => ({
            product: modifier.product,
            attributeValue: modifier.attributeValue,
            priceExtra: modifier.priceExtra,
            quantity: modifier.quantity,
            portionNo: modifier.portionNo,
            extras: modifier.extras,
            totalPortion: modifier.totalPortion,
        }));
    }
}


