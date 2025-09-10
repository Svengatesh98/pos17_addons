/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { ListController } from "@web/views/list/list_controller";
import { onWillStart } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";
import { _t } from "@web/core/l10n/translation";
import { omit } from "@web/core/utils/objects";
import { ActionMenus, STATIC_ACTIONS_GROUP_NUMBER } from "@web/search/action_menus/action_menus";

patch(ListController.prototype, {
    setup() {
        super.setup?.();

        this.userService = useService("user");

        onWillStart(async () => {
            try {
                // Check group membership
                const [hideDelete, hideDuplicate, hideExport,hideActionBtn, isAdmin] = await Promise.all([
                    this.userService.hasGroup("bi_advance_hide_show_menu.group_hide_delete_action"),
                    this.userService.hasGroup("bi_advance_hide_show_menu.group_hide_duplicate_action"),
                    this.userService.hasGroup("bi_advance_hide_show_menu.group_hide_export_action"),
                    this.userService.hasGroup("bi_advance_hide_show_menu.group_hide_action_btn"),
                    this.userService.hasGroup("base.group_system"),
                ]);

                // Hide actions only if user is NOT admin and is in the respective group
                this.hideDelete = hideDelete && !isAdmin;
                this.hideDuplicate = hideDuplicate && !isAdmin;
                this.hideExport = hideExport && !isAdmin;
                this.hideActionbtn=hideActionBtn && !isAdmin;

            } catch (error) {
                console.error("Error in ListController group check:", error);
            }
        });
    },
     get actionMenuItems() {
        // Hide action menu if the user is in the restricted group and not an admin
        if (this.hideActionbtn && !this.isAdmin) {
            return { action: [], print: [] };
        }

        const { actionMenus } = this.props.info;
        const staticActionItems = Object.entries(this.getStaticActionMenuItems())
            .filter(([key, item]) => item.isAvailable === undefined || item.isAvailable())
            .sort(([k1, item1], [k2, item2]) => (item1.sequence || 0) - (item2.sequence || 0))
            .map(([key, item]) =>
                Object.assign(
                    { key, groupNumber: STATIC_ACTIONS_GROUP_NUMBER },
                    omit(item, "isAvailable")
                )
            );

        return {
            action: [...staticActionItems, ...(actionMenus.action || [])],
            print: actionMenus.print,
        };
    },

      getStaticActionMenuItems() {
        const list = this.model.root;
        const isM2MGrouped = list.groupBy.some((groupBy) => {
            const fieldName = groupBy.split(":")[0];
            return list.fields[fieldName].type === "many2many";
        });
      

        return {
            export: {
                isAvailable: () => this.isExportEnable && !this.hideExport,
                sequence: 10,
                icon: "fa fa-upload",
                description: _t("Export"),
                callback: () => this.onExportData(),
            },
          
            duplicate: {
                isAvailable: () => this.activeActions.duplicate && !isM2MGrouped && !this.hideDuplicate,
                sequence: 35,
                icon: "fa fa-clone",
                description: _t("Duplicate"),
                callback: () => this.duplicateRecords(),
            },
            delete: {
                isAvailable: () => this.activeActions.delete && !isM2MGrouped && !this.hideDelete,
                sequence: 40,
                icon: "fa fa-trash-o",
                description: _t("Delete"),
                callback: () => this.onDeleteSelectedRecords(),
            },
        };
    }

});


  


// import { ListController } from "@web/views/list/list_controller";
// import { patch } from "@web/core/utils/patch";
// import { _t } from "@web/core/l10n/translation";
// import { onWillStart } from "@odoo/owl";
// import { useService } from "@web/core/utils/hooks";
// patch(ListController.prototype, {
//     async setup() {
//         await super.setup();

//         // Check if user has restricted groups
//         const orm = services.orm;
//         this.userService = useService("user");

//         this.hideDelete = await orm.call("res.users", "has_group", ["bi_advance_hide_show_menu.group_hide_delete_action"]);
//         this.hideDuplicate = await orm.call("res.users", "has_group", ["bi_advance_hide_show_menu.group_hide_duplicate_action"]);
//         this.hideExport = await orm.call("res.users", "has_group", ["bi_advance_hide_show_menu.group_hide_export_action"]);
//     },

//     getStaticActionMenuItems() {
//         const list = this.model.root;
//         const isM2MGrouped = list.groupBy.some((groupBy) => {
//             const fieldName = groupBy.split(":")[0];
//             return list.fields[fieldName].type === "many2many";
//         });
      

//         return {
//             export: {
//                 isAvailable: () => this.isExportEnable && !this.hideExport,
//                 sequence: 10,
//                 icon: "fa fa-upload",
//                 description: _t("Export"),
//                 callback: () => this.onExportData(),
//             },
//             archive: {
//                 isAvailable: () => this.archiveEnabled && !isM2MGrouped,
//                 sequence: 20,
//                 icon: "oi oi-archive",
//                 description: _t("Archive"),
//                 callback: () => {
//                     this.dialogService.add(ConfirmationDialog, this.archiveDialogProps);
//                 },
//             },
//             unarchive: {
//                 isAvailable: () => this.archiveEnabled && !isM2MGrouped,
//                 sequence: 30,
//                 icon: "oi oi-unarchive",
//                 description: _t("Unarchive"),
//                 callback: () => this.toggleArchiveState(false),
//             },
//             duplicate: {
//                 isAvailable: () => this.activeActions.duplicate && !isM2MGrouped && !this.hideDuplicate,
//                 sequence: 35,
//                 icon: "fa fa-clone",
//                 description: _t("Duplicate"),
//                 callback: () => this.duplicateRecords(),
//             },
//             delete: {
//                 isAvailable: () => this.activeActions.delete && !isM2MGrouped && !this.hideDelete,
//                 sequence: 40,
//                 icon: "fa fa-trash-o",
//                 description: _t("Delete"),
//                 callback: () => this.onDeleteSelectedRecords(),
//             },
//         };
//     }
// });
