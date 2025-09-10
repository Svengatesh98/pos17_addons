from odoo import models


class PosSession(models.Model):
    _inherit = 'pos.session'

    def _pos_ui_models_to_load(self):
        """
        Add both product.template and product.modifiers to the list of models to load.
        """
        res = super()._pos_ui_models_to_load()
        for model_name in ('product.template',
                           'product.modifiers',
                           'product.attribute',
                           'product.template.attribute.value', 
                           'product.template.attribute.line',
                           'product.product',

                           
                           ):
            if model_name not in res:
                res.append(model_name)
        return res


    # def _pos_ui_models_to_load(self):
    #     res = super()._pos_ui_models_to_load()
    #     res += ['product.template', 'product.product']
    #     return list(set(res))


    # ─────────────── product.template ───────────────

    def _loader_params_product_template(self):
        return {
            'search_params': {
                'domain': [['sale_ok', '=', True], ['available_in_pos', '=', True]],
                'fields': [
                    'name',
                    'display_name',
                    'product_variant_ids',
                    'product_variant_count',
                    'modifier_ids',
                    'is_modifier',
                    'allow_portion',
                    'apply_selector',
                    'min_selector',
                    'max_selector',
                    'slice_product_ids',
                ],
            },
            # 'context': {
            #     'display_default_code': False,
            # },
        }

    def _get_pos_ui_product_template(self, params):
        return self.env['product.template'].search_read(
            domain=params['search_params']['domain'],
            fields=params['search_params']['fields'],
            # context=params.get('context', {}),
        )

    # ─────────────── product.modifiers ───────────────

    def _loader_params_product_modifiers(self):
        return {
            'search_params': {
                'domain': [],
                'fields': ["name", "desc", "price", "product_id"],
            }
        }

    def _get_pos_ui_product_modifiers(self, params):
        return self.env['product.modifiers'].search_read(
            domain=params['search_params'].get('domain', []),
            fields=params['search_params']['fields'],

        )
    
     # ─────────────── product.attributes ───────────────
    def _loader_params_product_attribute(self):
        return {
            'search_params': {
                'domain': [],  # load all attributes, or add a filter
                'fields': ['id', 'display_type', 'name', 'is_modifier'],
            }
        }

    def _get_pos_ui_product_attribute(self, params):
        return self.env['product.attribute'].search_read(
            domain=params['search_params'].get('domain', []),
            fields=params['search_params']['fields'],
        )
    

    # ───────── product.template.attribute.value ─────────
    def _loader_params_product_template_attribute_value(self):
        return {
            "search_params": {
                "domain": [],
                "fields": ["id", "name", "attribute_id",],
            }
        }

    def _get_pos_ui_product_template_attribute_value(self, params):
        return self.env["product.template.attribute.value"].search_read(
            **params["search_params"]
        )

    # ───────── product.product.attribute.line ─────────
    # Correct loader for product.template.attribute.line
    def _loader_params_product_template_attribute_line(self):
        return {
            "search_params": {
                "domain": [],
                "fields": ["id", "attribute_id", "product_tmpl_id",],
            }
        }

    def _get_pos_ui_product_template_attribute_line(self, params):
        return self.env["product.template.attribute.line"].search_read(
            **params["search_params"]
        )
    



    def _loader_params_pos_order_line(self):
        result = super()._loader_params_pos_order_line()
        result['search_params']['fields'].append('modifier_parent_id')
        return result


    # def _get_pos_ui_product_template_attribute_line(self, params):
    #     domain = params.get('search_params', {}).get('domain', [])
    #     fields = params.get('search_params', {}).get('fields', [])
    #     return self.env['product.template.attribute.line'].search_read(domain=domain, fields=fields)

    # def _loader_params_product_product(self):
    #     return {
    #         'search_params': {
    #             'domain': [['available_in_pos', '=', True]],
    #             'fields': [
    #                 'id', 'name', 'display_name', 'list_price',
    #                 'image_128', 'barcode', 'default_code', 'tracking',
    #                 'available_in_pos', 'product_tmpl_id', 'uom_id'
    #             ],
    #         },
    #     }

    # def _get_pos_ui_product_product(self, params):
    #     domain = params.get('search_params', {}).get('domain', [])
    #     fields = params.get('search_params', {}).get('fields', [])
    #     return self.env['product.product'].search_read(domain=domain, fields=fields)


    

