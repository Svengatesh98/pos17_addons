/** @odoo-module **/
import { ErrorPopup } from "@point_of_sale/app/errors/popups/error_popup";
import { _t } from "@web/core/l10n/translation";
import { useService } from "@web/core/utils/hooks";
import { Component } from "@odoo/owl";
import { Navbar } from "@point_of_sale/app/navbar/navbar";

// Your existing NavIcon button component
export class NavIcon extends Component {
    static template = "cd_navbar.NavIcon";
    setup() {
        this.popup = useService("popup");
    }
    async onClick() {
        await this.popup.add(ErrorPopup, {
            title: _t("Add Products"),
            body: _t("Please add products before clicking Home delivery"),
        });
    }
}

// New button component with your two buttons logic
export class FloorButtons extends Component {
    static template = "cd_navbar.FloorButtons";

    toggleEditMode() {
        this.env.pos.toggleEditMode?.();
    }
    onSwitchButtonClick() {
        const newStyle = this.env.pos.floorPlanStyle === "kanban" ? "default" : "kanban";
        this.env.pos.floorPlanStyle = newStyle;
        localStorage.setItem("floorPlanStyle", newStyle);
    }
}

// Add both to Navbar components so you can use them in Navbar template
Navbar.components = { 
    ...Navbar.components, 
    NavIcon,
    FloorButtons,
};

// import { ErrorPopup } from "@point_of_sale/app/errors/popups/error_popup";
// import { _t } from "@web/core/l10n/translation";
// import { useService } from "@web/core/utils/hooks";
// import { Component } from "@odoo/owl";
// import { Navbar } from "@point_of_sale/app/navbar/navbar";
// export class NavIcon extends Component {
//     static template = "cd_navbar.NavIcon";
//     setup() {
//         this.popup = useService("popup")
//     }
//     async onClick() {
//         await this.popup.add(ErrorPopup, {
//             title: _t("Add Products"),
//             body: _t("Please add products before clicking Home delivery"),
//         });
//     }
// }
// // Add the Timer component to the Navbar components
// Navbar.components = { ...Navbar.components, NavIcon };

