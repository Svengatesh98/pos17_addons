from odoo import fields, models, api


class PosConfig(models.TransientModel):
    _inherit = 'res.config.settings'
    
    pos_kitchen_print = fields.Boolean(related="pos_config_id.pos_kitchen_print",
                                    string="Allow Kitchen Receipt Print",
                                    help="Allow Kitchen Receipt Print.",
                                     readonly=False
                                   )