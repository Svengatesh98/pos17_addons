from odoo import models, fields, api
from odoo import models

class PosSession(models.Model):
    _inherit = 'pos.session'

    def _pos_ui_models_to_load(self):
        res = super()._pos_ui_models_to_load()
        res.append('sale.order.type')
        return res

    def _loader_params_sale_order_type(self):
        return {
            'search_params': {
                # 'domain': [('state', '=', 'draft')],
                'domain': [],
                # 'fields': ['id', 'name', 'show_select_table_btn'],
                "fields": [ 'name', 'icon_code', 'icon_image', 'is_order_number_required', 'partner_id', 'pos_config_ids', 'show_select_table_btn'],
            },
        }

    def _get_pos_ui_sale_order_type(self, params):
        return self.env['sale.order.type'].search_read(**params['search_params'])
    






class PosConfig(models.Model):
    _inherit = 'pos.config'

    def _pos_ui_models_to_load(self):
        result = super()._pos_ui_models_to_load()
        if 'restaurant.table' not in result:
            result.append('restaurant.table')
        return result
    
    def _loader_params_pos_ui(self):
        result = super()._loader_params_pos_ui()
        result['restaurant.table'] = {
            'search_params': {
                'domain': [('pos_config_id', 'in', self.ids)],
                'fields': [
                    'id',
                    'name',
                    'floor_id',
                    'pos_config_id',
                    'seats',
                    'position_h',
                    'position_v',
                    'shape',
                    'width',
                    'height',
                ],
            }
        }
        return result

#     def _loader_params_pos_ui(self):
#         result = super()._loader_params_pos_ui()
#         result['restaurant.table'] = {
#             'search_params': {
#                 'domain': [('floor_id', '!=', False)],
#                 'fields': [
#                     'id', 'name', 'floor_id', 'pos_config_id', 'seats',
#                     'position_h', 'position_v', 'shape','width','height',
#                 ],

                
# #                     name 
# # floor_id 
# # shape 
# # position_h 
# # position_v 
# # width 
# # height 
# # seats 
# # color 
# # active 
#             }
#         }
#         return result




# class PosConfig(models.Model):
#     _inherit = 'pos.config'

#     def _pos_ui_model_fields(self):
#         result = super()._pos_ui_model_fields()
#         pos_order_fields = result.get('pos.order', [])
#         pos_order_fields.append('pos_custom_code')
#         result['pos.order'] = pos_order_fields
#         return result


# class PosSession(models.Model):
#     _inherit = 'pos.session'

#     def _pos_ui_models_to_load(self):
#         res = super()._pos_ui_models_to_load()
#         res.append('sale.order.type')
#         print("_pos_ui_models_to_load result:", res)
#         return res

#     def _loader_params_custom_model(self):
#         params = {
#             'search_params': {
#                 'domain': [('state', '=', 'draft')],
#                 'fields': ['name', 'show_select_table_btn'],
#             },
#         }
#         print("_loader_params_custom_model params:", params)
#         return params

#     def _get_pos_ui_custom_model(self, params):
#         records = self.env['sale.order.type'].search_read(**params['search_params'])
#         print("_get_pos_ui_custom_model records:", records)
#         return records


# class PosSession(models.Model):
#     # “””Extends the `pos.session` model.”””
#     _inherit = 'pos.session'
#     def _pos_ui_models_to_load(self):
#         res = super()._pos_ui_models_to_load()
#         res.append('sale.order.type')
#         return res
#     def _loader_params_custom_model(self):
#         return {
#             'search_params': {
#                 'domain': [('state', '=', 'draft')],
#                 'fields': ['name', 'show_select_table_btn'],
#             },
#         }
    
#     def _get_pos_ui_custom_model(self, params):
#         return self.env['sale.order.type'].search_read(**params['search_params'])


# class PosConfig(models.Model):
#     _inherit = 'pos.config'

#     print("PosConfig class loaded")  # Debugging

#     def _load_pos_data(self):
#         print("Entering _load_pos_data")  # Debugging
#         data = super(PosConfig, self)._load_pos_data()
#         print("Parent _load_pos_data result:", data)  # Debugging
#         sale_order_types = self.env['sale.order.type'].search_read([], ['name', 'show_select_table_btn'])
#         print("Loaded Sale Order Types in _load_pos_data:", sale_order_types)  # Debugging
#         data['sale_order_types'] = sale_order_types
#         print("Updated data with sale_order_types:", data)  # Debugging
#         return data
    

# class PosSession(models.Model):
#     # “””Extends the `pos.session` model.”””
#     _inherit = 'pos.session'
#     def _pos_ui_models_to_load(self):
#         res = super()._pos_ui_models_to_load()
#         res.append('sale.order.type')
#         return res
#     def _loader_params_custom_model(self):
#         return {
#             'search_params': {
#                 'domain': [('state', '=', 'draft')],
#                 'fields': ['name', 'show_select_table_btn'],
#             },
#         }
    
#     def _get_pos_ui_custom_model(self, params):
#         return self.env['sale.order.type'].search_read(**params['search_params'])

