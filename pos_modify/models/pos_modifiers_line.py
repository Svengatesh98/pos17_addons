from odoo import fields, models


class PosModifierLine(models.Model):
    _name = "pos.modifier.line"
    _description = "Product Modifier Items"

    product_id = fields.Many2one("product.product", string="Product", required=True)
    modifier_price = fields.Float("Price Extra", default=0.0)
    lst_price = fields.Float("Original Price", related="product_id.lst_price")
    modifier_id = fields.Many2one("pos.modifier", required=True)

    modifier_parent_uid = fields.Char(string="Modifier Parent UID")
    # sis_modifier = fields.Boolean(string="Is Modifier")
    # modifier_parent_id = fields.Many2one('pos.order.line', string='Modifier Parent Line')