/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { ListController } from "@web/views/list/list_controller";
import { onWillStart } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";

patch(ListController.prototype, {
    setup() {
        super.setup?.();  // Always call parent

        this.userService = useService("user");

        onWillStart(async () => {
            try {
                const [hasCreate, hasExport, isAdmin] = await Promise.all([
                    this.userService.hasGroup("bi_advance_hide_show_menu.group_create_btn_access"),
                    this.userService.hasGroup("bi_advance_hide_show_menu.group_export_btn_access"),
                    this.userService.hasGroup("base.group_system"),
                ]);

                // Hide "New" button unless user is in group and NOT admin
                if ((hasCreate && !isAdmin)) {
                    this.activeActions.create = false;
                }

                // Hide "Export" button unless user is in group and NOT admin
                if ((hasExport && !isAdmin)) {
                    this.activeActions.exportXlsx = false;
                    this.activeActions.export = false;
                }

            } catch (err) {
                console.error("Error hiding buttons based on groups:", err);
            }
        });
    },
});











////////----------------------------------------------------------
// /** @odoo-module **/

// import { patch } from "@web/core/utils/patch";
// import { ListController } from "@web/views/list/list_controller";

// patch(ListController.prototype, {
//     // Make setup async so we can await if needed
//     async setup() {
//         // 1️⃣ Run the original setup to build activeActions
//         await super.setup?.();

//         // 2️⃣ Turn off the create action
//         //    This makes `t-if="activeActions.create"` false in the template,
//         //    so the New button never renders.
//         this.activeActions.create = false;
//     },
// });

////////----------------------------------------------------------

// import { patch } from "@web/core/utils/patch";
// import { ListController } from "@web/views/list/list_controller";
// import { useService } from "@web/core/utils/hooks";
// import { onMounted } from "@odoo/owl";

// patch(ListController.prototype, {
//     setup() {
//         super.setup?.();

//         this.userService = useService("user");
//         this._hideCreateBtn = false;

//         // Async group check
//         this.userService.hasGroup("bi_advance_hide_show_menu.group_create_btn_access").then((hasGroup) => {
//             this._hideCreateBtn = hasGroup;
//         });
//     },

//     onMounted() {
//         super.onMounted?.();

//         // Delay a bit to ensure group check is done
//         setTimeout(() => {
//             if (this._hideCreateBtn) {
//                 const btn = this.rootRef?.el?.querySelector(".o_list_button_add");
//                 if (btn) {
//                     btn.style.display = "none";
//                 }
//             }
//         }, 200); // 200ms to wait DOM ready
//     },

//     async onClickCreate() {
//         if (this._hideCreateBtn) {
//             // Do nothing
//             return;
//         }
//         return super.onClickCreate?.();
//     },
// });
