/** @odoo-module */

import { patch } from "@web/core/utils/patch";
import { useService } from "@web/core/utils/hooks";
import { onWillStart } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { ActionMenus } from "@web/search/action_menus/action_menus";
import { session } from "@web/session";

let export_group = false;
let delete_group = false;
let print_group = false;
let duplicate_group = false;
let action_group = false;
let export_group_btn = false;

// Fetch group permissions asynchronously
const groupPromises = Promise.all([
    session.user_has_group('bi_advance_hide_show_menu.group_hide_print_btn').then(hasGroup => print_group = hasGroup),
    session.user_has_group('bi_advance_hide_show_menu.group_hide_action_btn').then(hasGroup => action_group = hasGroup),
    session.user_has_group('bi_advance_hide_show_menu.group_hide_export_action').then(hasGroup => export_group = hasGroup),
    session.user_has_group('bi_advance_hide_show_menu.group_export_btn_access').then(hasGroup => export_group_btn = hasGroup),
    session.user_has_group('bi_advance_hide_show_menu.group_hide_delete_action').then(hasGroup => delete_group = hasGroup),
    session.user_has_group('bi_advance_hide_show_menu.group_hide_duplicate_action').then(hasGroup => duplicate_group = hasGroup),
]);

const patchActionMenu = {
    setup() {
        super.setup(...arguments);
        this.orm = useService("orm");
        this.actionService = useService("action");
        const self = this;

        onWillStart(async () => {
            await groupPromises;
            self.actionItems = action_group ? [] : await self.setActionItems(self.props);
        });

        // Note: onWillUpdateProps is not needed unless props change dynamically triggers action menu updates
        // If required, uncomment and adjust:
        /*
        onWillUpdateProps(async (nextProps) => {
            await groupPromises;
            self.actionItems = action_group ? [] : await self.setActionItems(nextProps);
        });
        */
    },

    get printItems() {
        const printActions = this.props.items.print || [];
        return print_group ? [] : printActions.map(action => ({
            action,
            description: action.name,
            key: action.id,
        }));
    },

    async setActionItems(props) {
        // Callback-based actions
        let callbackActions = (props.items.other || []).map(action => ({
            ...action,
            key: `action-${action.description}`,
        }));

        // Filter out actions based on group permissions
        callbackActions = callbackActions.filter(action => {
            if (action.key === 'action-export' && (export_group || export_group_btn)) return false;
            if (action.key === 'action-delete' && delete_group) return false;
            if (action.key === 'action-duplicate' && duplicate_group) return false;
            return true;
        });

        // Action-based actions
        const actionActions = props.items.action || [];
        const formattedActions = actionActions.map(action => ({
            action,
            description: action.name,
            key: action.id,
        }));

        // ActionMenus registry components
        const registryActions = [];
        let registryActionId = 0;
        for (const { Component, getProps } of registry.category("action_menus").getAll()) {
            const itemProps = await getProps(props, this.env);
            if (itemProps) {
                registryActions.push({
                    Component,
                    key: `registry-action-${registryActionId++}`,
                    props: itemProps,
                });
            }
        }

        return [...callbackActions, ...formattedActions, ...registryActions];
    },
};

patch(ActionMenus.prototype, patchActionMenu);