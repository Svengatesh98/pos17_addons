/** @odoo-module **/



//==================================================================================================================
import { patch } from "@web/core/utils/patch";
import { FormController } from "@web/views/form/form_controller";
import { KanbanRenderer } from "@web/views/kanban/kanban_renderer";
import { ListRenderer } from "@web/views/list/list_renderer";
import { useService } from "@web/core/utils/hooks";
import { onWillStart } from "@odoo/owl";
import { _t } from "@web/core/l10n/translation";
import { omit } from "@web/core/utils/objects";
import { ActionMenus, STATIC_ACTIONS_GROUP_NUMBER } from "@web/search/action_menus/action_menus";
patch(FormController.prototype, {
    setup() {
        console.log("[Button Visibility] Patching FormController setup");
        super.setup();
        this.userService = useService("user");
        console.log("[Button Visibility] User service initialized");
        
        onWillStart(async () => {
            console.log("[Button Visibility] Starting permission checks");
            
            try {
                // Check all permissions in parallel
                const [
                    shouldHideCreate,
                    shouldHideEdit,
                    shouldHideDelete,
                    isAdmin
                ] = await Promise.all([
                    this.userService.hasGroup('bi_advance_hide_show_menu.group_create_btn_access'),
                    this.userService.hasGroup('bi_advance_hide_show_menu.group_edit_form_btn_access'),
                    this.userService.hasGroup("bi_advance_hide_show_menu.group_hide_delete_action"),
                    this.userService.hasGroup('base.group_system')
                ]);
                 this.shouldHideDelete = shouldHideDelete && !isAdmin;
        

                // Update both controller flags and UI actions
                if (!isAdmin) {
                    console.log("[Button Visibility] User is not admin, applying restrictions");
                    
                    if (shouldHideCreate) {
                        console.log("[Button Visibility] Hiding create button");
                        this.canCreate = false;
                        if (this.props.archInfo?.activeActions?.create !== undefined) {
                            this.props.archInfo.activeActions.create = false;
                            console.log("[Button Visibility] Create action disabled in activeActions");
                        } else {
                            console.warn("[Button Visibility] Create action not found in activeActions");
                        }
                    }
                    
                    if (shouldHideEdit) {
                        console.log("[Button Visibility] Hiding edit button");
                        this.canEdit = false;
                        if (this.props.archInfo?.activeActions?.edit !== undefined) {
                            this.props.archInfo.activeActions.edit = false;
                            console.log("[Button Visibility] Edit action disabled in activeActions");
                        } else {
                            console.warn("[Button Visibility] Edit action not found in activeActions");
                        }
                    }
                } else {
                    console.log("[Button Visibility] User is admin, no restrictions applied");
                }

                console.log("[Button Visibility] Final state:", {
                    canCreate: this.canCreate,
                    canEdit: this.canEdit,
                    activeActions: this.props.archInfo?.activeActions
                });
            } catch (error) {
                console.error("[Button Visibility] Error in button visibility patch:", error);
            }
        });
    },


 getStaticActionMenuItems() {
        const { activeActions } = this.archInfo;
        return {
         
            delete: {
                isAvailable: () => activeActions.delete && !this.model.root.isNew && !this.shouldHideDelete,
                sequence: 40,
                icon: "fa fa-trash-o",
                description: _t("Delete"),
                callback: () => this.deleteRecord(),
                skipSave: true,
            },
           
        };
    },

    

    get actionMenuItems() {
        const { actionMenus } = this.props.info;
        const staticActionItems = Object.entries(this.getStaticActionMenuItems())
            .filter(([key, item]) => item.isAvailable === undefined || item.isAvailable())
            .sort(([k1, item1], [k2, item2]) => (item1.sequence || 0) - (item2.sequence || 0))
            .map(([key, item]) =>
                Object.assign({ key }, omit(item, "isAvailable", "sequence"), {
                    groupNumber: STATIC_ACTIONS_GROUP_NUMBER,
                })
            );
            console.log('staticActionItems',staticActionItems);

        return {
            action: [...staticActionItems, ...(actionMenus.action || [])],
            print: actionMenus.print,
        };
    }


    
});





export const patchKanbanRendererHideButton = {
    setup() {
        super.setup(); // Owl 2.0 syntax (no more this._super())
        const userService = useService("user");
        
        onWillStart(async () => {
            try {
                const [
                    create_group,
                    admin_group
                ] = await Promise.all([
                    userService.hasGroup('bi_advance_hide_show_menu.group_create_btn_access'),
                    userService.hasGroup('base.group_system')
                ]);

                console.log("Kanban Button Visibility:", {
                    create_group,
                    admin_group,
                    hasCreateGroup: this.has_create_group,
                    activeActions: this.props.archInfo?.activeActions
                });

                if (create_group && !admin_group) {
                    this.has_create_group = false;
                    if (this.props.archInfo?.activeActions?.create !== undefined) {
                        this.props.archInfo.activeActions.create = false;
                        console.log("Kanban: Create button hidden successfully");
                    } else {
                        console.warn("Kanban: Create action not found in activeActions");
                    }
                }
            } catch (error) {
                console.error("Kanban Button Visibility Error:", error);
            }
        });
    }
};

patch(KanbanRenderer.prototype, patchKanbanRendererHideButton);


export const patchListControllerHideButtons = {
    setup() {
        super.setup(); // Owl 2.0 syntax (no more this._super())
        const userService = useService("user");
        
        onWillStart(async () => {
            try {
                const [
                    hideCreate,
                    hideExport,
                    isAdmin
                ] = await Promise.all([
                    userService.hasGroup('bi_advance_hide_show_menu.group_create_btn_access'),
                    userService.hasGroup('bi_advance_hide_show_menu.group_export_btn_access'),
                    userService.hasGroup('base.group_system')
                ]);

                if (this.activeActions) {
                    // Hide Create button if needed
                    if (hideCreate && !isAdmin) {
                        this.activeActions.create = false;
                    }
                    
                    // Hide Export button if needed
                    if (hideExport && this.activeActions.exportXlsx) {
                        this.activeActions.exportXlsx = false;
                    }
                }
            } catch (error) {
                console.error("List button visibility error:", error);
            }
        });
    }
};

patch(ListRenderer.prototype, patchListControllerHideButtons);


//=========================================================================================================================
// import { patch } from "@web/core/utils/patch";
// import { FormController } from "@web/views/form/form_controller";
// import { useService } from "@web/core/utils/hooks";
// import { onWillStart } from "@odoo/owl";

// patch(FormController.prototype,{
//     setup() {
//         super.setup();
//         this.userService = useService("user");
        
//         onWillStart(async () => {
//             // Check if user has the required group
//             const hasCreateAccess = await this.userService.hasGroup(
//                 'bi_advance_hide_show_menu.group_create_btn_access'
//             );
            
//             // Override canCreate based on group permission
//             if (hasCreateAccess) {
//                 this.canCreate = false;
// //debugger;
//                 // Also update the activeActions to ensure UI consistency
//                 if (this.archInfo?.activeActions) {
//                     this.archInfo.activeActions.create = false;
//                 }
//             }
//         });
//     },
// });


//  patch(FormController.prototype,{
//     setup() {
//         super.setup();
//         this.userService = useService("user");
        
//         onWillStart(async () => {
//             // Check if user has the required group
//             const hasEditAccess = await this.userService.hasGroup(
//                 'bi_advance_hide_show_menu.group_edit_form_btn_access'
//             );
            
//             // Override canCreate based on group permission
//             if (hasEditAccess) {
//               this.canEdit = false;
//                 debugger;
//                 // Also update the activeActions to ensure UI consistency
//                 if (this.archInfo?.activeActions) {
//                     this.archInfo.activeActions.edit = false;
//                 }
//             }
//         });
//     },
// });


