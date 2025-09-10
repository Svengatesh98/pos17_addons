
from odoo import models

class PosSession(models.Model):
    _inherit = 'pos.session'

    def _pos_ui_models_to_load(self):
        """
        Add both product.template and product.modifiers to the list of models to load.
        """
        res = super()._pos_ui_models_to_load()
        for model_name in (
                           'product.product',
                           
                           
                           ):
            if model_name not in res:
                res.append(model_name)
        return res

    # ─────────────── product.template ───────────────

    
    
    def _loader_params_product_product(self):
        res = super()._loader_params_product_product()
        res["search_params"]["fields"].append("arabic_name")
        # res['search_params']['fields'].extend([
        #     'image_128',
        # ])
        # print('res---------->',res)
        return res
    
    # res["search_params"]["fields"].append("arabic_name")