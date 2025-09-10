# -*- coding: utf-8 -*-
# Part of Odoo. See LICENSE file for full copyright and licensing details.
from odoo import fields, models


class SaleOrderType(models.Model):
    _name = 'sale.order.type'
    _description = "Sale Order Type"

    name = fields.Char(string="Name")
    icon_code = fields.Char(string='Icon Code')
    icon_image = fields.Binary(string="Icon Image")
    is_order_number_required = fields.Boolean(string='Is Order Number Required')
    partner_id = fields.Many2one('res.partner', string="Customer")
    pos_config_ids = fields.Many2many(
        comodel_name='pos.config',
        string='Restricted Shops',
        help='Select the POS configurations (shops) where this sale type should NOT be available. If no shops are selected, the sale type will be available in all shops.'
    )
    show_select_table_btn = fields.Boolean('Show Select Table Button in the Product Screen?')


class PosOrder(models.Model):
    _inherit = 'pos.order'

    sale_order_type_id = fields.Many2one('sale.order.type', string='Sale Type')
    pos_customer_code = fields.Char(string='Order Number')

    # def _order_fields(cls, ui_order):
    #     res = super()._order_fields(ui_order)
    #     res['sale_order_type_id'] = ui_order.get('sale_order_type_id', False)
    #     res['pos_customer_code'] = ui_order.get('pos_customer_code', '')  # safer with default
    #     return res
    
    # @classmethod
    def _order_fields(cls, ui_order):
        res = super()._order_fields(ui_order)
        res['sale_order_type_id'] = ui_order.get('sale_order_type_id', False)
        res['pos_customer_code'] = ui_order.get('pos_customer_code', '')
        return res
    # def _get_fields_for_draft_order(self):
    #     fields = super(PosOrder, self)._get_fields_for_draft_order()
    #     fields.extend([
    #         'sale_order_type_id', 'pos_customer_code',
    #     ])
    #     return fields

    # def _order_fields(self, ui_order):
    #     res = super(PosOrder, self)._order_fields(ui_order)
    #     res['sale_order_type_id'] = ui_order.get('sale_order_type_id', False)
    #     res['pos_customer_code'] = ui_order.get('pos_customer_code')
    #     return res

    # def _export_for_ui(self, order):
    #     result = super(PosOrder, self)._export_for_ui(order)
    #     result['sale_order_type_id'] = order.sale_order_type_id.id
    #     result['pos_customer_code'] = order.pos_customer_code
    #     return result