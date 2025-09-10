
from odoo import models, fields, api

class POSConfigInherit(models.Model):
    _inherit = 'pos.config'

    allow_qr_code = fields.Boolean(string="Add QR Code in Receipt")

    def get_product_fields(self):
        fields = super().get_product_fields()
        fields.append('arabic_name')
        return fields

class POSOrder(models.Model):
    _inherit = 'pos.order'

    order_refunded = fields.Char(string="Order Refunded", required=False, )

    @api.model
    def create(self, values):
        res = super(POSOrder, self).create(values)
        if len(res.refunded_order_ids) != 0:
            res.order_refunded = ','.join(res.refunded_order_ids.mapped('pos_reference'))
        return res


class ProductTemplate(models.Model):
    _inherit = 'product.template'

    arabic_name = fields.Char()



   
