from odoo import models


class PosSession(models.Model):
    _inherit = 'pos.session'

    def _pos_ui_models_to_load(self):
        """
        Add both product.template and product.modifiers to the list of models to load.
        """
        res = super()._pos_ui_models_to_load()
        for model_name in ('pos.modifier', 
                            'pos.modifier.line',
                           'product.template',
                           'product.product'
                           
                           
                           ):
            if model_name not in res:
                res.append(model_name)
        return res

    # ─────────────── product.template ───────────────

    
    def _loader_params_pos_modifier(self):
        return {
            'search_params': {
                'domain': [],
                'fields': ["name", "modifier_line_ids", "num_of_products"],
            }
        }

    def _get_pos_ui_pos_modifier(self, params):
        return self.env['pos.modifier'].search_read(
            domain=params['search_params'].get('domain', []),
            fields=params['search_params']['fields'],
        )


    def _loader_params_pos_modifier_line(self):
        return {
            'search_params': {
                'domain': [],
                'fields': ['modifier_id', 'product_id', 'modifier_price', 'lst_price'],
            }
        }

    def _get_pos_ui_pos_modifier_line(self, params):
        return self.env['pos.modifier.line'].search_read(
            domain=params['search_params'].get('domain', []),
            fields=params['search_params']['fields'],
        )

    def _loader_params_product_template(self):
            return {
                'search_params': {
                    'domain': [],
                    'fields': ['name', 'modifier_ids'],
                }
            }

    def _get_pos_ui_product_template(self, params):
        return self.env['product.template'].search_read(
            domain=params['search_params']['domain'],
            fields=params['search_params']['fields'],
        )
    
 

    def _loader_params_product_product(self):
        res = super()._loader_params_product_product()

        # Add modifier products explicitly
        modifier_products = self.env['pos.modifier.line'].search([]).mapped('product_id').ids

        if modifier_products:
            res['search_params']['domain'] = [
                '|', ('id', 'in', modifier_products), res['search_params']['domain']
            ]
        return res


    # @api.model
    # def _loader_params_product_template(self):
    #     result = super()._loader_params_product_template()
    #     result['search_params']['fields'].extend(['modifier_ids'])
    #     return result

    # @api.model
    # def _get_pos_ui_product_template(self, params):
    #     result = super()._get_pos_ui_product_template(params)
    #     # Optional: you can post-process `result` if needed
    #     return result
    

    # PATCH product.product loader (recommended)
    # def _loader_params_product_product(self):
    #     res = super()._loader_params_product_product()
    #     res['search_params']['fields'] += ['product_tmpl_id', 'display_name', 'uom_id']
    #     return res
   





        
    # def _get_pos_ui_pos_modifier(self, params):
    #     # return a list of modifier records
    #     return self.env['pos.modifier'].search_read([], ['name', 'modifier_line_ids'])

    # def _get_pos_ui_pos_modifier_line(self, params):
    #     return self.env['pos.modifier.line'].search_read([], ['product_id', 'modifier_price', 'modifier_id'])

    # def _pos_ui_model_product_template(self):
    #     res = super()._pos_ui_model_product_template()
    #     res['fields'].append('modifier_ids')
    #     return res