# -*- coding: utf-8 -*-
# Part of Odoo. See LICENSE file for full copyright and licensing details.


from odoo import fields, models


class PosConfig(models.Model):
    _inherit = 'pos.config'

    modifier_product_always_separate_order_line = fields.Boolean(string="Modifiers Product Always Separate Order line?")
