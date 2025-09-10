# In your model file

from odoo import models,fields

class ProductProduct(models.Model):
    _inherit = 'product.product'

    arabic_name = fields.Char(related='product_tmpl_id.arabic_name', store=True)


    # def _loader_params_product_product(self):
    #     res = super()._loader_params_product_product()
    #     res["search_params"]["fields"].append("arabic_name")
    #     print('res',res)
    #     return res

    # def _loader_params_product_product(self):
    #     result = super()._loader_params_product_product()
    #     result['search_params']['fields'].append('arabic_name')
    #     return result

    # def _get_pos_ui_product_product(self, params):
    #     res = super()._get_pos_ui_product_product(params)
    #     for product in res:
    #         product_template = self.env['product.template'].browse(product['product_tmpl_id'][0])
    #         product['arabic_name'] = product_template.arabic_name
    #     return res
