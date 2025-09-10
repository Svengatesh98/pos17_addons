/** @odoo-module **/

import { _t } from "@web/core/l10n/translation";
import { useService } from "@web/core/utils/hooks";
import { Component, useState, onMounted } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { usePos } from "@point_of_sale/app/store/pos_hook";

export class SaleTypeWidget extends Component {
    static template = "cd_pos_restaurant_customize.SaleTypeWidget";
    static defaultProps = {
        confirmText: _t("Return"),
        cancelText: _t("Cancel"),
        title: _t("Select Sale Type"),
        body: "",
    };

    setup() {
        super.setup();
        this.pos = usePos();
        this.popup = useService("popup");
        this.state = useState({ selectedId: null });
        this.saleTypeList = [];
        onMounted(this.onMounted);
    }

    async onMounted() {
        if (this.pos.sale_type && this.pos.pos_session?.config_id) {
            const currentConfigId = this.pos.pos_session.config_id[0];
            this.saleTypeList = this.pos.sale_type.filter((saleType) => {
                if (saleType.pos_config_ids && saleType.pos_config_ids.length > 0) {
                    return !saleType.pos_config_ids.includes(currentConfigId);
                }
                return true;
            });
        } else {
            this.saleTypeList = [];
        }

        const order = this.pos.get_order();
        this.state.selectedId = order ? order.get_sale_order_type_id() : null;
    }

    async selectItem(itemId) {
        this.pos.selected_sale_type_id = itemId;
        const order = this.pos.get_order();
        if (order && !order.finalized) {
            order.set_sale_order_type_id(itemId);
            const selectedSaleType = this.pos.sale_type.find((x) => x.id === itemId);
            const saletypePartnerId = selectedSaleType?.partner_id?.[0];
            const partner = saletypePartnerId ? this.pos.db.get_partner_by_id(saletypePartnerId) : null;

            if (partner) {
                if (this.pos.config.limit_partners && this.pos.config.iface_available_partner_ids.includes(partner.id)) {
                    order.set_client(partner);
                } else if (!this.pos.config.limit_partners) {
                    order.set_client(partner);
                }
            } else {
                const posConfig = this.pos.config;
                if (posConfig.sh_enable_default_customer && posConfig.sh_default_customer_id) {
                    const defaultCustomer = posConfig.sh_default_customer_id;
                    if (defaultCustomer) {
                        order.set_client(this.pos.db.get_partner_by_id(defaultCustomer[0]));
                    } else {
                        order.set_client(null);
                    }
                } else {
                    order.set_client(null);
                }
            }

            if (!selectedSaleType.show_select_table_btn) {
                if (order.pos?.table) {
                    order.pos.table = null;
                    order.table = null;
                }
                this.pos.table = null;
            }

            if (order.pos?.table) {
                order.pos.table = null;
                order.table = null;
                this.pos.table = null;
            }

            this.env.posbus?.trigger("table-set");
            this.state.selectedId = order.get_sale_order_type_id() || false;

            this.posbusTriggerSelectSaleType(selectedSaleType);
        } else {
            this.state.selectedId = false;
            this.pos.table = null;
        }

        await this.confirm();
    }

    async confirm() {
        this.props.resolve({ confirmed: true, payload: await this.getPayload() });
        this.trigger("close-popup");
    }

    cancel() {
        this.props.resolve({ confirmed: false, payload: null });
        this.trigger("close-popup");
    }

    async getPayload() {
        return null;
    }

    posbusTriggerSelectSaleType(selectedSaleType) {
        const saletypeIconImageUrl = selectedSaleType.icon_image
            ? `/web/image/sale.order.type/${selectedSaleType.id}/icon_image`
            : null;
        const saletypeName = selectedSaleType.name;
        this.env.posbus?.trigger("update-sale-type", {
            id: selectedSaleType.id,
            name: saletypeName,
            iconImageUrl: saletypeIconImageUrl,
        });
    }
}

registry.category("popups").add("SaleTypeWidget", SaleTypeWidget);
