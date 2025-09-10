from odoo import fields, models, api


class PosConfig(models.TransientModel):
    _inherit = 'res.config.settings'
    
    pos_res_floorscreen_hide = fields.Boolean(related="pos_config_id.pos_res_floorscreen_hide",
                                    string="Hide pos restaurant Floor Screen",
                                    help="Prevents the POS restaurant floor layout from appearing." 
                                    "Useful when tables are not needed in the POS UI .",
                                     readonly=False
                                   )