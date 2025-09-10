from odoo import models

class PosSession(models.Model):
    _inherit = 'pos.session'

    def _pos_ui_models_to_load(self):
        result = super()._pos_ui_models_to_load()
        if 'pos.config' not in result:
            result.append('pos.config')
        return result

    def _loader_params_pos_config(self):
        return {
            "search_params": {
                "domain": [('id', '=', self.config_id.id)],
                "fields": ['id', 'pos_res_floorscreen_hide'],  # Add any other needed fields here
            }
        }

    def _get_pos_ui_pos_config(self, params):
        return self.env['pos.config'].search_read(
            domain=params["search_params"]["domain"],
            fields=params["search_params"]["fields"]
        ) or []

    def _get_pos_ui_data(self):
        res = super()._get_pos_ui_data()
        res['pos.config'] = self._get_pos_ui_pos_config(self._loader_params_pos_config())
        return res



# from odoo import models

# class PosSession(models.Model):
#     _inherit = 'pos.session'


#     def _pos_ui_models_to_load(self):
#         result = super()._pos_ui_models_to_load()
#         if 'pos.config' not in result:
#             result.append('pos.config')
#         return result

#     def _loader_params_pos_config(self):
#         return {
#             "search_params": {
#                 "domain": [('id', '=', self.config_id.id)],  # Only the current session's config
#                 "fields": [
#                     'id',
#                     'name',
#                     'pos_res_floorscreen_hide',  # your custom field to hide floor screen
#                     # add more fields here if needed
#                 ],
#             }
#         }

#     def _get_pos_ui_pos_config(self, params):
#         return self.env['pos.config'].search_read(
#             domain=params["search_params"]["domain"],
#             fields=params["search_params"]["fields"]
#         )


   