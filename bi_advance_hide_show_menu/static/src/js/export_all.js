/** @odoo-module **/

import { DropdownItem } from "@web/core/dropdown/dropdown_item";
import { registry } from "@web/core/registry";
import { archParseBoolean } from "@web/views/utils";
import { STATIC_ACTIONS_GROUP_NUMBER } from "@web/search/action_menus/action_menus";

import { Component } from "@odoo/owl";

const cogMenuRegistry = registry.category("cogMenu");

/**
 * 'Export All' menu
 */
export class ExportAll extends Component {
    static template = "web.ExportAll";
    static components = { DropdownItem };

    async onDirectExportData() {
        this.env.searchModel.trigger('direct-export-data');
    }
}

export const exportAllItem = {
    Component: ExportAll,
    groupNumber: STATIC_ACTIONS_GROUP_NUMBER,
    isDisplayed: async (env) => {
        try {
            const userService = env.services.user;
            const [isAdmin, inGroup] = await Promise.all([
                userService.hasGroup("base.group_system"),
                userService.hasGroup("bi_advance_hide_show_menu.group_export_btn_access"),
            ]);

            const showExport =
                (isAdmin || !inGroup) && // Admin always sees, others only if NOT in export group
                env.config.viewType === "list" &&
                !env.model.root.selection.length &&
                archParseBoolean(env.config.viewArch.getAttribute("export_xlsx"), true);

            return showExport;
        } catch (error) {
            console.error("Export menu visibility error:", error);
            return false;
        }
    },
};

// Replace existing export-all-menu
cogMenuRegistry.remove("export-all-menu");
cogMenuRegistry.add("export-all-menu", exportAllItem, { sequence: 10 });
