from odoo import fields, models

class PosSession(models.Model):
    _inherit = 'pos.session'

    def _pos_ui_models_to_load(self):
        result = super()._pos_ui_models_to_load()
        result.append('sale.order.type')
        return result

    def _loader_params_sale_order_type(self):
        return {
            "search_params": {
                "domain": [],
                # "fields": ["name", "id", "show_select_table_btn", "pos_config_ids"]
                 "fields": [ 'name', 'icon_code', 'icon_image', 'is_order_number_required', 'partner_id', 'pos_config_ids', 'show_select_table_btn']

               
            }
        }

    def _get_pos_ui_sale_order_type(self, params):
        return self.env['sale.order.type'].search_read(
            params["search_params"]["domain"],
            params["search_params"]["fields"]
        )
