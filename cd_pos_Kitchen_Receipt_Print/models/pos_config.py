from odoo import fields, models


class PosConfig(models.Model):
    """Inherited pos configuration setting for adding some
            fields for restricting out-of stock"""
    _inherit = 'pos.config'

    pos_kitchen_print = fields.Boolean(string="Hide pos restaurant Floor Screen",
                                    help="Prevents the POS restaurant floor layout from appearing." 
                                    "Useful when tables are not needed in the POS UI .", 
                                     )
    
    
    