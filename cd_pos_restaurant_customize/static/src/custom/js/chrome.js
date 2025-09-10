/** @odoo-module **/
import { patch } from "@web/core/utils/patch";
import { PosStore } from "@point_of_sale/app/store/pos_store";
import { PaymentScreen } from "@point_of_sale/app/screens/payment_screen/payment_screen";
import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { FloorScreen } from "@pos_restaurant/app/floor_screen/floor_screen";
import { TipScreen } from "@pos_restaurant/app/tip_screen/tip_screen";
import { ConnectionLostError } from "@web/core/network/rpc_service";


const NON_IDLE_EVENTS = [
    "mousemove",
    "mousedown",
    "touchstart",
    "touchend",
    "touchmove",
    "click",
    "scroll",
    "keypress",
];
let IDLE_TIMER_SETTER;

console.log("the file is patched");

patch(PosStore.prototype, {

   async start() {
        await super.start();
        if (this.pos.config.iface_floorplan) {
            this._setActivityListeners();
        }
    },

    _setScreenData(name) {
        // Prevent setting screen data for FloorScreen
        if (name === 'FloorScreen') return;
        super._setScreenData(...arguments);
    },

    get startScreen() {
        if (this.pos.config.iface_floorplan) {
            const table = this.pos.table;
            return {
                name: 'FloorScreen',
                props: {
                    floor: table ? table.floor : null,
                },
            };
        } else {
            return super.startScreen;
        }
    },

    _showSavedScreen(pos, newSelectedOrder) {
        if (!newSelectedOrder) {
            this.showScreen('FloorScreen', {
                floor: pos.table ? pos.table.floor : null,
            });
        } else {
            super._showSavedScreen(pos, newSelectedOrder);
        }
    },

    _setActivityListeners() {
        IDLE_TIMER_SETTER = this._setIdleTimer.bind(this);
        for (const event of NON_IDLE_EVENTS) {
            window.addEventListener(event, IDLE_TIMER_SETTER);
        }
    },

    _setIdleTimer() {
        if (this._shouldResetIdleTimer()) {
            clearTimeout(this.idleTimer);
            this.idleTimer = setTimeout(() => {
                this._actionAfterIdle();
            }, 60000); // 1 minute idle timeout
        }
    },

    _actionAfterIdle() {
        if (!this._shouldResetIdleTimer()) return;
        if (this.tempScreen?.isShown) {
            this.trigger('close-temp-screen');
        }
        const table = this.env.pos.table;
        this.showScreen('FloorScreen', {
            floor: table ? table.floor : null,
        });
    },

    _shouldResetIdleTimer() {
        const order = this.env.pos.get_order();
        const stayOnPayment = this.mainScreen?.name === 'PaymentScreen' && order?.paymentlines?.length > 0;
        return (
            super._shouldResetIdleTimer?.() &&
            this.env.pos.config.iface_floorplan &&
            !stayOnPayment &&
            this.mainScreen?.name !== 'FloorScreen'
        );
    },

    async _closePos() {
        if (IDLE_TIMER_SETTER) {
            for (const event of NON_IDLE_EVENTS) {
                window.removeEventListener(event, IDLE_TIMER_SETTER);
            }
        }
        await super._closePos();
    },
});