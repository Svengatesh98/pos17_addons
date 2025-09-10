/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { KanbanController } from "@web/views/kanban/kanban_controller";
import { useService } from "@web/core/utils/hooks";
import { onWillStart } from "@odoo/owl";

patch(KanbanController.prototype, {
    setup() {
        super.setup();
        const userService = useService("user");

        onWillStart(async () => {
            try {
                const [inCreateGroup, isAdmin] = await Promise.all([
                    userService.hasGroup("bi_advance_hide_show_menu.group_create_btn_access"),
                    userService.hasGroup("base.group_system"),
                ]);
  // Hide "New" button unless user is in group and NOT admin
                if ((inCreateGroup && !isAdmin)) {
                     this.props.archInfo.activeActions.create = false;
                }
                // Safety check before altering
                // if (this.props.archInfo?.activeActions) {
                //     this.props.archInfo.activeActions.create = inCreateGroup && !isAdmin;
                // }
            } catch (e) {
                console.error("Kanban button visibility error:", e);
            }
        });
    }
});
