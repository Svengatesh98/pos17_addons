from odoo import models, fields,api


class posCustomerInherit(models.Model):
    _inherit = 'res.partner'
    
    # sh_customer_discount = fields.Float(string='POS Discount')
    sh_enable_max_dic = fields.Boolean(string='Set maximum customer discount')
    sh_maximum_discount = fields.Float(string='Discount ')
    sh_discount_type = fields.Selection([('percentage', 'Percentage(%)'), (
        'fixed', 'Fixed')], string='Discount Type', default='percentage')
    

    
    
    

class ResConfigSettings(models.TransientModel):
    _inherit = 'res.config.settings'

    sh_pos_enable_customer_max_discount = fields.Boolean(
        string="Enable Customer Maximum Discount",
        config_parameter='cd_pos_customer_maximum_discount.sh_pos_enable_customer_max_discount'
    )    
    # @api.model
    # def set_values(self):
    #     super().set_values()
    #     pos_configs = self.env['pos.config'].search([])
    #     for config in pos_configs:
    #         config.sh_pos_enable_customer_max_discount = self.sh_pos_enable_customer_max_discount



class PosSession(models.Model):
    _inherit = 'pos.session'

    def _loader_params_res_partner(self):
        result = super()._loader_params_res_partner()
        result['search_params']['fields'].extend([
            'sh_enable_max_dic',
            'sh_maximum_discount',
            'sh_discount_type'
        ])
        # print("Updated loader params for res.partner:", result)  # Debug print
        return result
    
# s

 


    

   

