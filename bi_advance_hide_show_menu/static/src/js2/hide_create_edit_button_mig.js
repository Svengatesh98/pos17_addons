/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { ListRenderer } from "@web/views/list/list_renderer";
import { KanbanRenderer } from "@web/views/kanban/kanban_renderer";
import { FormController } from "@web/views/form/form_controller";
import { startServices } from "@web/env";

startServices().then(async (env) => {
    const user = env.services.user;

    const [
        hideCreate,
        hideEdit,
        hideExport,
        isAdmin
    ] = await Promise.all([
        user.hasGroup("bi_advance_hide_show_menu.group_create_btn_access"),
        user.hasGroup("bi_advance_hide_show_menu.group_edit_form_btn_access"),
        user.hasGroup("bi_advance_hide_show_menu.group_export_btn_access"),
        user.hasGroup("base.group_system"),
    ]);

    patch(ListRenderer.prototype, "bi_hide_buttons.ListRenderer", {
        setup() {
            super.setup?.();
            if (hideCreate && !isAdmin) {
                this.props.archInfo.activeActions.create = false;
            }
            if (hideExport && !isAdmin) {
                this.props.archInfo.activeActions.exportXlsx = false;
            }
        },
    });

    patch(KanbanRenderer.prototype, "bi_hide_buttons.KanbanRenderer", {
        setup() {
            super.setup?.();
            if (hideCreate && !isAdmin) {
                this.props.archInfo.activeActions.create = false;
            }
        },
    });

    patch(FormController.prototype, "bi_hide_buttons.FormController", {
        setup() {
            super.setup?.();
            if (hideCreate && !isAdmin) {
                this.props.archInfo.activeActions.create = false;
            }
            if (hideEdit && !isAdmin) {
                this.props.archInfo.activeActions.edit = false;
            }
        },
    });
});

// /** @odoo-module **/

// import { patch } from "@web/core/utils/patch";
// import { ListRenderer } from "@web/views/list/list_renderer";
// import { KanbanRenderer } from "@web/views/kanban/kanban_renderer";
// import { FormController } from "@web/views/form/form_controller";
// import { startServices } from "@web/env"; // ✅ This provides the environment with all services

// (async function applyPatches() {
//     const env = await startServices();
//     const user = env.services.user;

//     const [hasCreate, hasEdit, hasExport, isAdmin] = await Promise.all([
//         user.hasGroup("bi_advance_hide_show_menu.group_create_btn_access"),
//         user.hasGroup("bi_advance_hide_show_menu.group_edit_form_btn_access"),
//         user.hasGroup("bi_advance_hide_show_menu.group_export_btn_access"),
//         user.hasGroup("base.group_system"),
//     ]);

//     patch(ListRenderer.prototype, "hide_buttons.ListRenderer", {
//         setup() {
//             super.setup?.();
//             if (hasCreate && !isAdmin) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//             if (hasExport && !isAdmin) {
//                 this.props.archInfo.activeActions.exportXlsx = false;
//             }
//         },
//     });

//     patch(KanbanRenderer.prototype, "hide_buttons.KanbanRenderer", {
//         setup() {
//             super.setup?.();
//             if (hasCreate && !isAdmin) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//         },
//     });

//     patch(FormController.prototype, "hide_buttons.FormController", {
//         setup() {
//             super.setup?.();
//             if (hasCreate && !isAdmin) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//             if (hasEdit && !isAdmin) {
//                 this.props.archInfo.activeActions.edit = false;
//             }
//         },
//     });
// })();


// import { patch } from "@web/core/utils/patch";
// import { ListRenderer } from "@web/views/list/list_renderer";
// import { KanbanRenderer } from "@web/views/kanban/kanban_renderer";
// import { FormController } from "@web/views/form/form_controller";
// import { registry } from "@web/core/registry";

// (async function applyPatches() {
//     const user = await registry.category("services").get("user").start();

//     const [hasCreate, hasEdit, hasExport, isAdmin] = await Promise.all([
//         user.hasGroup("bi_advance_hide_show_menu.group_create_btn_access"),
//         user.hasGroup("bi_advance_hide_show_menu.group_edit_form_btn_access"),
//         user.hasGroup("bi_advance_hide_show_menu.group_export_btn_access"),
//         user.hasGroup("base.group_system"),
//     ]);

//     patch(ListRenderer.prototype, "hide_buttons.ListRenderer", {
//         setup() {
//             super.setup?.();
//             if (hasCreate && !isAdmin) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//             if (hasExport && !isAdmin) {
//                 this.props.archInfo.activeActions.exportXlsx = false;
//             }
//         },
//     });

//     patch(KanbanRenderer.prototype, "hide_buttons.KanbanRenderer", {
//         setup() {
//             super.setup?.();
//             if (hasCreate && !isAdmin) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//         },
//     });

//     patch(FormController.prototype, "hide_buttons.FormController", {
//         setup() {
//             super.setup?.();
//             if (hasCreate && !isAdmin) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//             if (hasEdit && !isAdmin) {
//                 this.props.archInfo.activeActions.edit = false;
//             }
//         },
//     });
// })();



// import { patch } from "@web/core/utils/patch";
// import { ListRenderer } from "@web/views/list/list_renderer";
// import { KanbanRenderer } from "@web/views/kanban/kanban_renderer";
// import { FormController } from "@web/views/form/form_controller";
// import { registry } from "@web/core/registry";

// async function applyPatches() {
//     const userService = registry.category("services").get("user");
//     const user = await userService.start({});
//     let groupPermissions = {
//         create_group: false,
//         edit_group: false,
//         export_group: false,
//         export_group_btn: false,
//         admin_group: false,
//     };
//     const [
//         hasCreateGroup,
//         hasEditGroup,
//         hasExportGroupBtn,
//         isAdmin
//     ] = await Promise.all([
//         user.hasGroup("bi_advance_hide_show_menu.group_create_btn_access"),
//         user.hasGroup("bi_advance_hide_show_menu.group_edit_form_btn_access"),
//         user.hasGroup("bi_advance_hide_show_menu.group_export_btn_access"),
//         user.hasGroup("base.group_system"),
//     ]);

//     patch(ListRenderer.prototype, "bi_hide_buttons.ListRenderer", {
//         setup() {
//             this._super();
//             if (hasCreateGroup && !isAdmin) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//             if (hasExportGroupBtn && !isAdmin) {
//                 this.props.archInfo.activeActions.exportXlsx = false;
//             }
//         },
//     });

//     patch(KanbanRenderer.prototype, "bi_hide_buttons.KanbanRenderer", {
//         setup() {
//             this._super();
//             if (hasCreateGroup && !isAdmin) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//         },
//     });

//     patch(FormController.prototype, "bi_hide_buttons.FormController", {
//         setup() {
//             this._super();
//             if (hasCreateGroup && !isAdmin) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//             if (hasEditGroup && !isAdmin) {
//                 this.props.archInfo.activeActions.edit = false;
//             }
//         },
//     });
// }

// applyPatches();


// import { patch } from "@web/core/utils/patch";
// import { ListRenderer } from "@web/views/list/list_renderer";
// import { KanbanRenderer } from "@web/views/kanban/kanban_renderer";
// import { FormController } from "@web/views/form/form_controller";
// import { registry } from "@web/core/registry";
// import { userService } from "@web/core/user_service";

// // /home/cielo18/odoo17/addons/web/static/src/core/user_service.js

// (async function applyPatches() {
//     const { user } = await userService();

//     const [
//         create_group,
//         edit_group,
//         export_group_btn,
//         admin_group
//     ] = await Promise.all([
//         user.hasGroup("bi_advance_hide_show_menu.group_create_btn_access"),
//         user.hasGroup("bi_advance_hide_show_menu.group_edit_form_btn_access"),
//         user.hasGroup("bi_advance_hide_show_menu.group_export_btn_access"),
//         user.hasGroup("base.group_system"),
//     ]);

//     // Patch List Renderer
//     patch(ListRenderer.prototype, "bi_hide_buttons.ListRenderer", {
//         setup() {
//             this._super();
//             if (create_group && !admin_group) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//             if (export_group_btn && !admin_group) {
//                 this.props.archInfo.activeActions.exportXlsx = false;
//             }
//         },
//     });

//     // Patch Kanban Renderer
//     patch(KanbanRenderer.prototype, "bi_hide_buttons.KanbanRenderer", {
//         setup() {
//             this._super();
//             if (create_group && !admin_group) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//         },
//     });

//     // Patch Form Controller
//     patch(FormController.prototype, "bi_hide_buttons.FormController", {
//         setup() {
//             this._super();
//             if (create_group && !admin_group) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//             if (edit_group && !admin_group) {
//                 this.props.archInfo.activeActions.edit = false;
//             }
//         },
//     });

// })();
/** @odoo-module **/

// import { patch } from "@web/core/utils/patch";
// import { ListRenderer } from "@web/views/list/list_renderer";
// import { KanbanRenderer } from "@web/views/kanban/kanban_renderer";
// import { FormController } from "@web/views/form/form_controller";
// // import { startServices } from "@web/core/services/start";
// import { startServices } from "@web/env";

// (async function applyPatches() {
//     const { user } = await startServices();

//     const [
//         hasCreateGroup,
//         hasEditGroup,
//         hasExportGroupBtn,
//         isAdmin
//     ] = await Promise.all([
//         user.hasGroup("bi_advance_hide_show_menu.group_create_btn_access"),
//         user.hasGroup("bi_advance_hide_show_menu.group_edit_form_btn_access"),
//         user.hasGroup("bi_advance_hide_show_menu.group_export_btn_access"),
//         user.hasGroup("base.group_system"),
//     ]);

//     patch(ListRenderer.prototype, "bi_hide_buttons.ListRenderer", {
//         setup() {
//             this._super();
//             if (hasCreateGroup && !isAdmin) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//             if (hasExportGroupBtn && !isAdmin) {
//                 this.props.archInfo.activeActions.exportXlsx = false;
//             }
//         },
//     });

//     patch(KanbanRenderer.prototype, "bi_hide_buttons.KanbanRenderer", {
//         setup() {
//             this._super();
//             if (hasCreateGroup && !isAdmin) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//         },
//     });

//     patch(FormController.prototype, "bi_hide_buttons.FormController", {
//         setup() {
//             this._super();
//             if (hasCreateGroup && !isAdmin) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//             if (hasEditGroup && !isAdmin) {
//                 this.props.archInfo.activeActions.edit = false;
//             }
//         },
//     });

// })();


// import { patch } from "@web/core/utils/patch";
// import { ListRenderer } from "@web/views/list/list_renderer";
// import { KanbanRenderer } from "@web/views/kanban/kanban_renderer";
// import { FormController } from "@web/views/form/form_controller";
// import { session } from "@web/session";

// (async function applyPatches() {
//     const [
//         create_group,
//         edit_group,
//         export_group_btn,
//         admin_group
//     ] = await Promise.all([
//         session.user_has_group("bi_advance_hide_show_menu.group_create_btn_access"),
//         session.user_has_group("bi_advance_hide_show_menu.group_edit_form_btn_access"),
//         session.user_has_group("bi_advance_hide_show_menu.group_export_btn_access"),
//         session.user_has_group("base.group_system"),
//     ]);

//     // List View patch
//     patch(ListRenderer.prototype, "bi_hide_buttons.ListRenderer", {
//         setup() {
//             this._super();
//             if (create_group && !admin_group) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//             if (export_group_btn && !admin_group) {
//                 this.props.archInfo.activeActions.exportXlsx = false;
//             }
//         },
//     });

//     // Kanban View patch
//     patch(KanbanRenderer.prototype, "bi_hide_buttons.KanbanRenderer", {
//         setup() {
//             this._super();
//             if (create_group && !admin_group) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//         },
//     });

//     // Form View patch
//     patch(FormController.prototype, "bi_hide_buttons.FormController", {
//         setup() {
//             this._super();
//             if (create_group && !admin_group) {
//                 this.props.archInfo.activeActions.create = false;
//             }
//             if (edit_group && !admin_group) {
//                 this.props.archInfo.activeActions.edit = false;
//             }
//         },
//     });

// })();


// import { patch } from "@web/core/utils/patch";
// import { ListRenderer } from "@web/views/list/list_renderer";
// import { KanbanRenderer } from "@web/views/kanban/kanban_renderer";
// import { FormController } from "@web/views/form/form_controller";
// import { useService } from "@web/core/utils/hooks";
// import { onWillStart, onMounted } from "@odoo/owl";
// import { session } from "@web/session";

// console.log("import ............")
// let groupPermissions = {
//     create_group: false,
//     edit_group: false,
//     export_group: false,
//     export_group_btn: false,
//     admin_group: false,
// };
// const initializeGroups = async () => {
//     console.debug('Initializing group permissions...');
//     try {
//         const [create, edit, exportAction, exportBtn, admin] = await Promise.all([
//             session.user_has_group('bi_advance_hide_show_menu.group_create_btn_access'),
//             session.user_has_group('bi_advance_hide_show_menu.group_edit_form_btn_access'),
//             session.user_has_group('bi_advance_hide_show_menu.group_hide_export_action'),
//             session.user_has_group('bi_advance_hide_show_menu.group_export_btn_access'),
//             session.user_has_group('base.group_system'),
//         ]);
//         groupPermissions = {
//             create_group: create,
//             edit_group: edit,
//             export_group: exportAction,
//             export_group_btn: exportBtn,
//             admin_group: admin,
//         };
//         console.debug('Group permissions loaded:', groupPermissions);
//     } catch (error) {
//         console.error('Failed to load group permissions:', error);
//         // Fallback: show all buttons
//         groupPermissions = {
//             create_group: false,
//             edit_group: false,
//             export_group: false,
//             export_group_btn: false,
//             admin_group: false,
//         };
//     }
// };

// const groupPromise = initializeGroups();

// patch(FormController.prototype, {
// setup() {
//         super.setup(...arguments);

//         onMounted(async () => {
//             await groupPromise;
//             try {
//                 const actions = this.props.archInfo?.activeActions || this.props.actions || {};
//                 if (groupPermissions.create_group && !groupPermissions.admin_group && actions.create) {
//                     actions.create = false;
//                     console.debug('FormController: Disabled create action', { actions });
//                 }
//                 if (groupPermissions.edit_group && !groupPermissions.admin_group && actions.edit) {
//                     actions.edit = false;
//                     console.debug('FormController: Disabled edit action', { actions });
//                 }
//                 if (!actions.create && !actions.edit) {
//                     console.debug('FormController: No actions modified', { archInfo: this.props.archInfo, props: this.props });
//                 }
//             } catch (error) {
//                 console.error('FormController patch failed:', error);
//             }
//         });
//     },
// });
// Cache group permissions
//let groupPermissions = {
//    create_group: false,
//    edit_group: false,
//    export_group: false,
//    export_group_btn: false,
//    admin_group: false,
//};
//
//// Initialize group permissions once
//const initializeGroups = async () => {
//    console.debug('Initializing group permissions...');
//    try {
//        const [create, edit, exportAction, exportBtn, admin] = await Promise.all([
//            session.user_has_group('bi_advance_hide_show_menu.group_create_btn_access'),
//            session.user_has_group('bi_advance_hide_show_menu.group_edit_form_btn_access'),
//            session.user_has_group('bi_advance_hide_show_menu.group_hide_export_action'),
//            session.user_has_group('bi_advance_hide_show_menu.group_export_btn_access'),
//            session.user_has_group('base.group_system'),
//        ]);
//        groupPermissions = {
//            create_group: create,
//            edit_group: edit,
//            export_group: exportAction,
//            export_group_btn: exportBtn,
//            admin_group: admin,
//        };
//        console.debug('Group permissions loaded:', groupPermissions);
//    } catch (error) {
//        console.error('Failed to load group permissions:', error);
//        // Fallback: show all buttons
//        groupPermissions = {
//            create_group: false,
//            edit_group: false,
//            export_group: false,
//            export_group_btn: false,
//            admin_group: false,
//        };
//    }
//};
//
//const groupPromise = initializeGroups();
//
//const patchListRendererHideButtons = {
//    setup() {
//        super.setup(...arguments);
//
//        onMounted(async () => {
//            await groupPromise;
//            try {
//                const actions = this.activeActions || this.props.actions || {};
//                if (groupPermissions.create_group && !groupPermissions.admin_group && actions.create) {
//                    actions.create = false;
//                    console.debug('ListRenderer: Disabled create action', { actions });
//                }
//                if (groupPermissions.export_group_btn && actions.export_xlsx) {
//                    actions.export_xlsx = false;
//                    console.debug('ListRenderer: Disabled export_xlsx action', { actions });
//                }
//                if (!actions.create && !actions.export_xlsx) {
//                    console.debug('ListRenderer: No actions modified', { activeActions: this.activeActions, props: this.props });
//                }
//            } catch (error) {
//                console.error('ListRenderer patch failed:', error);
//            }
//        });
//    },
//};
//
//const patchKanbanRendererHideButton = {
//    setup() {
//        super.setup(...arguments);
//
//        onMounted(async () => {
//            await groupPromise;
//            try {
//                const actions = this.props.archInfo?.activeActions || this.props.actions || {};
//                if (groupPermissions.create_group && !groupPermissions.admin_group && actions.create) {
//                    actions.create = false;
//                    console.debug('KanbanRenderer: Disabled create action', { actions });
//                }
//                if (!actions.create) {
//                    console.debug('KanbanRenderer: No actions modified', { archInfo: this.props.archInfo, props: this.props });
//                }
//            } catch (error) {
//                console.error('KanbanRenderer patch failed:', error);
//            }
//        });
//    },
//};
//
//const patchFormControllerHideButtons = {
//    setup() {
//        super.setup(...arguments);
//
//        onMounted(async () => {
//            await groupPromise;
//            try {
//                const actions = this.props.archInfo?.activeActions || this.props.actions || {};
//                if (groupPermissions.create_group && !groupPermissions.admin_group && actions.create) {
//                    actions.create = false;
//                    console.debug('FormController: Disabled create action', { actions });
//                }
//                if (groupPermissions.edit_group && !groupPermissions.admin_group && actions.edit) {
//                    actions.edit = false;
//                    console.debug('FormController: Disabled edit action', { actions });
//                }
//                if (!actions.create && !actions.edit) {
//                    console.debug('FormController: No actions modified', { archInfo: this.props.archInfo, props: this.props });
//                }
//            } catch (error) {
//                console.error('FormController patch failed:', error);
//            }
//        });
//    },
//};
//
//patch(ListRenderer.prototype, 'bi_advance_hide_show_menu.list_renderer', patchListRendererHideButtons);
//patch(KanbanRenderer.prototype, 'bi_advance_hide_show_menu.kanban_renderer', patchKanbanRendererHideButton);
//patch(FormController.prototype, 'bi_advance_hide_show_menu.form_controller', patchFormControllerHideButtons);