from odoo import models, fields, api, _
from odoo.exceptions import UserError

class ProductTemplate(models.Model):
    _inherit = 'product.template'
    modifier_ids= fields.Many2many('pos.modifier', string='Combinations')
    is_modifier = fields.Boolean('Is Modifier Product?')
    # Extend detailed_type and type to include 'modifier'
    detailed_type = fields.Selection(selection_add=[
        ('modifier', '')
    ], ondelete={'modifier': 'set consu'})
    
    type = fields.Selection(selection_add=[
        ('modifier', '')
    ], ondelete={'modifier': 'set consu'})

    @api.onchange('sale_ok')
    def _onchange_sale_ok(self):
        if not self.sale_ok:
            self.available_in_pos = False

    @api.onchange('detailed_type')
    def _onchange_detailed_type(self):
        if self.detailed_type in [ 'modifier']:
            self.taxes_id = None

        if self.detailed_type in [ 'modifier'] and self.attribute_line_ids:
            raise UserError(_("Combo/Modifier products cannot contain variants or attributes"))

    @api.constrains('available_in_pos')
    def _check_combo_modifier_inclusions(self):
        for product in self:
            
                # Modifier check
                modifier_line = self.env['pos.modifier.line'].sudo().search([
                    ('product_id', 'in', product.product_variant_ids.ids)
                ], limit=1)
                if modifier_line:
                    raise UserError(_('You must first remove this product from the %s modifier group', modifier_line.modifier_id.name))

    def _create_variant_ids(self):
        res = super()._create_variant_ids()
        for template in self:
            archived_product = self.env['product.product'].search([
                ('product_tmpl_id', '=', template.id), ('active', '=', False)
            ], limit=1)
            if archived_product:
                

                # Modifier unlink
                modifier_lines = self.env['pos.modifier.line'].sudo().search([
                    ('product_id', '=', archived_product.id)
                ])
                modifier_ids = modifier_lines.mapped('modifier_id')
                modifier_lines.sudo().unlink()

                new_variants = template.product_variant_ids.filtered(lambda v: v.active)

             
                # Recreate modifier lines
                for modifier_id in modifier_ids:
                    self.env['pos.modifier.line'].sudo().create([
                        {
                            'product_id': variant.id,
                            'modifier_id': modifier_id.id,
                        } for variant in new_variants
                    ])
        return res

    def write(self, vals):
        res = super(ProductTemplate, self).write(vals)
        for product_template in self:
            if "detailed_type" in vals:
                if vals.get("detailed_type") != "combo":
                    product_template.combo_ids = False
        return res
    
    @api.model
    def _loader_params_product_template(self):
        res = super()._loader_params_product_template()
        res['search_params']['fields'].append('modifier_ids')
        return res

    @api.model
    def _get_pos_ui_product_template(self, params):
        res = super()._get_pos_ui_product_template(params)
        for product in res:
            product['modifier_ids'] = [
                (id, self.env['pos.modifier'].browse(id).name)
                for id in product['modifier_ids']
            ]
        return res


    

    class ProductProduct(models.Model):
        _inherit = 'product.product'
     
        modifier_parent_id = fields.Many2one('product.template', string='Modifier For')


        @api.onchange('detailed_type')
        def _onchange_detailed_type(self):
            if self.detailed_type in ['modifier']:
                self.taxes_id = None

