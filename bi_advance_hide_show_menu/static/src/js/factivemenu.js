 /** @odoo-module **/

// import { patch } from "@web/core/utils/patch";
// import { useService } from "@web/core/utils/hooks";
// import { onWillStart } from "@odoo/owl";
// import { ActionMenus } from "@web/search/action_menus/action_menus";
// import { registry } from "@web/core/registry";

// const cogMenuRegistry = registry.category("cogMenu");

// // ===========================================
// // ✅ Patch for ActionMenus (Action/Print/etc)
// // ===========================================
// patch(ActionMenus.prototype, {
//     setup() {
//         super.setup();
//         this.userService = useService("user");
//         this.permissions = {
//             print: false,
//             action: false,
//             export: false,
//             exportBtn: false,
//             delete: false,
//             duplicate: false,
//         };

//         onWillStart(async () => {
//             try {
//                 const [
//                     print,
//                     action,
//                     exportAction,
//                     exportBtn,
//                     deleteAction,
//                     duplicate,
//                 ] = await Promise.all([
//                     this.userService.hasGroup("bi_advance_hide_show_menu.group_hide_print_btn"),
//                     this.userService.hasGroup("bi_advance_hide_show_menu.group_hide_action_btn"),
//                     this.userService.hasGroup("bi_advance_hide_show_menu.group_hide_export_action"),
//                     this.userService.hasGroup("bi_advance_hide_show_menu.group_export_btn_access"),
//                     this.userService.hasGroup("bi_advance_hide_show_menu.group_hide_delete_action"),
//                     this.userService.hasGroup("bi_advance_hide_show_menu.group_hide_duplicate_action"),
//                 ]);

//                 this.permissions = {
//                     print,
//                     action,
//                     export: exportAction,
//                     exportBtn,
//                     delete: deleteAction,
//                     duplicate,
//                 };
//             } catch (error) {
//                 console.error("Error loading permissions:", error);
//             }
//         });
//     },

//     get printItems() {
//         if (this.permissions.print) {
//             return [];
//         }
//         return super.printItems;
//     },

//     async getActionItems(props) {
//         const items = await super.getActionItems(props);
//         if (this.permissions.action) {
//             return [];
//         }

//         return items.filter((item) => {
//             const key = String(item.key || "").toLowerCase();
//             const description = String(item.description || "").toLowerCase();

            

//             if (key.includes("delete") || description.includes("delete")) {
//                 return !this.permissions.delete;
//             }
//             if (key.includes("duplicate") || description.includes("duplicate")) {
//                 return !this.permissions.duplicate;
//             }
//             if (key.includes("export") || description.includes("export")) {
//                 return !(this.permissions.export || this.permissions.exportBtn);
//             }
//             return true;
//         });
//     },
// });

// // =============================
// // ✅ Patch for Import Menu
// // =============================
// const originalImportItem = cogMenuRegistry.get("import-menu");
// if (originalImportItem) {
//     cogMenuRegistry.remove("import-menu");
//     cogMenuRegistry.add(
//         "import-menu",
//         {
//             ...originalImportItem,
//             isDisplayed: async (env) => {
//                 const userService = env.services.user;
//                 const [isAdmin, inRestrictedGroup] = await Promise.all([
//                     userService.hasGroup("base.group_system"),
//                     userService.hasGroup("bi_advance_hide_show_menu.group_import_btn_access"),
//                 ]);
//                 return isAdmin || !inRestrictedGroup;
//             },
//         },
//         { sequence: originalImportItem.sequence || 1 }
//     );
// } else {
//     console.warn("import-menu not found in cogMenuRegistry.");
// }

// =============================
// ✅


import { patch } from "@web/core/utils/patch";
import { useService } from "@web/core/utils/hooks";
import { onWillStart } from "@odoo/owl";
import { ActionMenus } from "@web/search/action_menus/action_menus";

patch(ActionMenus.prototype,{
    setup() {
        super.setup();
        this.userService = useService("user");
        this.permissions = {
            print: false,
            action: false,
            export: false,
            exportBtn: false,
            delete: false,
            duplicate: false
        };

        onWillStart(async () => {
            await this.loadPermissions();
        });
    },

    async loadPermissions() {
        try {
            const [
                print,
                action,
                exportAction,
                exportBtn,
                deleteAction,
                duplicate
            ] = await Promise.all([
                this.userService.hasGroup('bi_advance_hide_show_menu.group_hide_print_btn'),
                this.userService.hasGroup('bi_advance_hide_show_menu.group_hide_action_btn'),
                this.userService.hasGroup('bi_advance_hide_show_menu.group_hide_export_action'),
                this.userService.hasGroup('bi_advance_hide_show_menu.group_export_btn_access'),
                this.userService.hasGroup('bi_advance_hide_show_menu.group_hide_delete_action'),
                this.userService.hasGroup('bi_advance_hide_show_menu.group_hide_duplicate_action')
            ]);

            this.permissions = {
                print,
                action,
                export: exportAction,
                exportBtn,
                delete: deleteAction,
                duplicate
            };
        } catch (error) {
            console.error("Error loading permissions:", error);
        }
    },

    get printItems() {
        if (this.permissions.print) {
            return [];
        }
        return super.printItems;
    },

    async getActionItems(props) {
        const items = await super.getActionItems(props);
        
        if (this.permissions.action) {
            return [];
        }

        return items.filter(item => {
            const itemKey = String(item.key || '');
            const description = String(item.description || '').toLowerCase();
             // Filter export actions
            if ((itemKey.includes('print') || description.includes('print'))) {
                return !(this.permissions.print || this.permissions.print);
            }
            // Filter delete actions
            if ((itemKey.includes('action') || description.includes('action'))) {
                return !this.permissions.action;
            }
            // Filter duplicate actions
            if ((itemKey.includes('export') || description.includes('export'))) {
                return !this.permissions.export;
            }
            // Filter export actions
            if ((itemKey.includes('exportBtn') || description.includes('exportBtn'))) {
                return !this.permissions.exportBtn;
            }
            // Filter delete actions
            if ((itemKey.includes('delete') || description.includes('delete'))) {
                return !this.permissions.delete;
            }
            // Filter duplicate actions
            if ((itemKey.includes('duplicate') || description.includes('duplicate'))) {
                return !this.permissions.duplicate;
            }
            return true;
        });
    }
});