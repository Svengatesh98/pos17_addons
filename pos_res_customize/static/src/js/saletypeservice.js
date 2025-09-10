
/** @odoo-module **/

import { registry } from "@web/core/registry";

export const saleTypeService = {
    start() {
        let saleTypes = [];
        let selectedSaleType = null;

        return {
            get saleTypes() {
                return saleTypes;
            },
            setSaleTypes(types) {
                saleTypes = types;
            },
            get selectedSaleType() {
                return selectedSaleType;
            },
            setSelectedSaleType(type) {
                selectedSaleType = type;
            },
        };
    },
};

registry.category("services").add("saleTypeService", saleTypeService);
