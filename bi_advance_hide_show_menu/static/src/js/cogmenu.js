/** @odoo-module **/
import { patch } from "@web/core/utils/patch";
import { ActionMenus } from "@web/search/action_menus/action_menus";
import { registry } from "@web/core/registry";
import { onWillStart, onWillUpdateProps } from "@odoo/owl";

const cogMenuRegistry = registry.category("cogMenu");

patch(ActionMenus.prototype, {
    setup() {
        super.setup();
        this.hideCogMenu = false;

        const evaluateContext = async () => {
            const context = this.props.context || {};
            this.hideCogMenu = context.group_hide_action_btn === true;

            if (!this.hideCogMenu) {
                this.registryItems = await this._registryItems();
            } else {
                this.registryItems = [];
            }
        };

        onWillStart(evaluateContext);
        onWillUpdateProps(evaluateContext);
    },

    async _registryItems() {
        const items = [];
        for (const item of cogMenuRegistry.getAll()) {
            const shouldDisplay = "isDisplayed" in item ? await item.isDisplayed(this.env) : true;
            if (shouldDisplay) {
                items.push({
                    Component: item.Component,
                    groupNumber: item.groupNumber,
                    key: item.Component.name,
                });
            }
        }
        return items;
    },

    get cogItems() {
        return [...this.actionItems, ...(this.registryItems || [])].sort((a, b) => {
            const groupDiff = (a.groupNumber || 0) - (b.groupNumber || 0);
            return groupDiff !== 0 ? groupDiff : (a.sequence || 0) - (b.sequence || 0);
        });
    },

    get hasItems() {
        return !this.hideCogMenu && (this.cogItems.length || this.printItems.length);
    },
});


// import { registry } from "@web/core/registry";

// const cogMenuRegistry = registry.category("cogMenu");

// // Try to get an existing item (use the actual key that exists in registry)
// const originalItem = cogMenuRegistry.get("export-all-menu"); // ✅ Use a valid one here

// if (originalItem) {
//     cogMenuRegistry.remove("export-all-menu");

//     cogMenuRegistry.add("export-all-menu", {
//         ...originalItem,
//         isDisplayed: async (env) => {
//             try {
//                 const userService = env.services.user;
//                 const [isAdmin, inHideGroup] = await Promise.all([
//                     userService.hasGroup("base.group_system"),
//                     userService.hasGroup("bi_advance_hide_show_menu.group_export_btn_access"),
//                 ]);

//                 // ✅ Logic: Show if admin, or user is NOT in hide group
//                 return (isAdmin || !inHideGroup) && originalItem.isDisplayed(env);
//             } catch (error) {
//                 console.error("Export menu visibility check failed:", error);
//                 return true;
//             }
//         },
//     }, { sequence: originalItem.sequence || 10 });
// } else {
//     console.warn("export-all-menu not found in cogMenuRegistry.");
// }
