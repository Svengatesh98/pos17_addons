from odoo import fields, models

class resConfig(models.TransientModel):
    _inherit = 'res.config.settings' 

    modifier_product_always_separate_order_line = fields.Boolean(
       related="pos_config_id.modifier_product_always_separate_order_line",
        string="Modifiers Product Always Separate Order line?",
          readonly=False
    )
   