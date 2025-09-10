/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { useService } from "@web/core/utils/hooks";
import { ImportRecords } from "@base_import/import_records/import_records";
import { registry } from "@web/core/registry";
import { onWillStart } from "@odoo/owl";

// 🔧 Patch ImportRecords component
patch(ImportRecords.prototype, {
    setup() {
        super.setup();
        this.userService = useService("user");
        this.hideImport = true;

        onWillStart(async () => {
            try {
                const [isAdmin, inGroup] = await Promise.all([
                    this.userService.hasGroup("base.group_system"),
                    this.userService.hasGroup("bi_advance_hide_show_menu.group_import_btn_access"),
                ]);

                // ✅ Show only if Admin or NOT in restricted group
                this.hideImport = !isAdmin && inGroup; // Only hide if NOT Admin AND in group
            } catch (error) {
                console.error("Error checking import visibility:", error);
                this.hideImport = true;
            }
        });
    },

    importRecords() {
        if (this.hideImport) {
            console.warn("Import blocked: insufficient permissions.");
            return;
        }
        return super.importRecords(...arguments);
    },
});

// 🔧 Patch Import menu item
const cogMenuRegistry = registry.category("cogMenu");
const originalImportItem = cogMenuRegistry.get("import-menu");

cogMenuRegistry.remove("import-menu");
cogMenuRegistry.add("import-menu", {
    ...originalImportItem,
    isDisplayed: async (env) => {
        try {
            const userService = env.services.user;
            const [isAdmin, inGroup] = await Promise.all([
                userService.hasGroup("base.group_system"),
                userService.hasGroup("bi_advance_hide_show_menu.group_import_btn_access"),
            ]);

            // ✅ Show if Admin or NOT in restricted group
            return (isAdmin || !inGroup) && originalImportItem.isDisplayed(env);
        } catch (error) {
            console.error("Error checking menu visibility:", error);
            return false;
        }
    }
}, { sequence: 1 });


// import { patch } from "@web/core/utils/patch";
// import { useService } from "@web/core/utils/hooks";
// import { ImportRecords } from "@base_import/import_records/import_records";
// import { registry } from "@web/core/registry";
// import { onWillStart } from "@odoo/owl";

// patch(ImportRecords.prototype, {
//     setup() {
//         super.setup();
//         this.userService = useService("user");
//         this.hideImport = false;

//         // onWillStart(async () => {
//         //     try {
//         //         const isAdmin = await this.userService.hasGroup('base.group_system');
//         //         const inGroup =await this.userService.hasGroup('bi_advance_hide_show_menu.group_import_btn_access');
//         //         this.hideImport = !isAdmin; // Hide for non-admin users
//         //     } catch (error) {
//         //         console.error("Error checking admin status:", error);
//         //         this.hideImport = false; // Default to showing if error occurs
//         //     }
//         // });
//         onWillStart(async () => {
//             try {
//                 const [inGroup, isAdmin] = await Promise.all([
//                     this.userService.hasGroup("bi_advance_hide_show_menu.group_import_btn_access"),
//                     this.userService.hasGroup("base.group_system"),
//                 ]);
//                 // ✅ Show only if in group and not admin
//                 this.hideImport = (inGroup && !isAdmin);
//             } catch (error) {
//                 console.error("Error checking admin/group status:", error);
//                 this.hideImport = true; // Safer default: hide on error
//             }
//         });

//     },

//     importRecords() {
//         if (this.hideImport) {
//             return; // Block import for non-admins
//         }
//         return super.importRecords(...arguments);
//     }
// });

// // // Also patch the menu item display condition
// const cogMenuRegistry = registry.category("cogMenu");
// const originalImportItem = cogMenuRegistry.get("import-menu");

// cogMenuRegistry.remove("import-menu");
// cogMenuRegistry.add("import-menu", {
//     ...originalImportItem,
//     isDisplayed: async (env) => {
//         try {
//             const userService = env.services.user;
//             const isAdmin = await userService.hasGroup('base.group_system');
//             return isAdmin && originalImportItem.isDisplayed(env);
//         } catch (error) {
//             console.error("Error checking admin status:", error);
//             return originalImportItem.isDisplayed(env);
//         }
//     }
// }, { sequence: 1 });