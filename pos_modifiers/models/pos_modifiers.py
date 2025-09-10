# -*- coding: utf-8 -*-

from odoo import fields, models, api
import json
import logging
_logger = logging.getLogger(__name__)
from functools import partial

class POSmodifiers(models.Model):
    _name = 'pos.modifiers'
    _description = 'POS Modifiers'

    name = fields.Many2one('product.product', string='Name', required=True)
    desc = fields.Char(string='Description')
    price = fields.Float(string='Price')
    pos_categoryid = fields.Many2one('pos.category')


# class Productmodifiers(models.Model):
#     _name = 'product.modifiers'
#     _description = 'Product Modifiers'

#     name = fields.Many2one('product.product', string='Name', required=True)
#     desc = fields.Char(string='Description')
#     price = fields.Float(string='Price')
#     product_id = fields.Many2one('product.product')
# class ProductModifiers(models.Model):
#     _name = 'product.modifiers'
#     _description = 'Product Modifiers'

#     name = fields.Many2one('product.product', string='Modifier Product', required=True)
#     desc = fields.Char(string='Description')
#     price = fields.Float(string='Price')
#     product_id = fields.Many2one('product.template', string='Parent Product')  # link to template

#     def get_product_variants(self):
#         """
#         Return all product.product variants for this modifier's parent template.
#         """
#         self.ensure_one()  # work on a single record
#         if not self.product_id:
#             return self.env['product.product']
        
#         # Search all variants for the template
#         variants = self.env['product.product'].search([('product_tmpl_id', '=', self.product_id.id)])
#         print('pppppppppppppppppppp--------------------------------------variants',variants)
#         return variants

# class ProductModifiers(models.Model):
#     _name = 'product.modifiers'
#     _description = 'Product Modifiers'

#     name = fields.Many2one('product.product', string='Modifier Product', required=True)
#     desc = fields.Char(string='Description')
#     price = fields.Float(string='Price')
#     product_id = fields.Many2one('product.template', string='Parent Product')  # link to template

#     variant_ids = fields.Many2many('product.product', string='Product Variants', compute='_onchange_product_id', store = True)

#     @api.onchange('product_id')
#     def _onchange_product_id(self):
#         """
#         When the parent product (template) changes, fetch all variants
#         of this template and store in variant_ids.
#         """
#         for record in self:
#             if record.product_id:
#                 variants = self.env['product.product'].search([
#                     ('product_tmpl_id', '=', record.product_id.id)
#                 ])
#                 record.variant_ids = [(6, 0, variants.ids)]  # set M2M field with variant IDs
#             else:
#                 record.variant_ids = [(5, 0, 0)]  # clear the M2M field

class ProductModifiers(models.Model):
    _name = 'product.modifiers'
    _description = 'Product Modifiers'

    name = fields.Many2one('product.product', string='Name', required=True)
    desc = fields.Char(string='Description')
    price = fields.Float(string='Price')
    product_id = fields.Many2one('product.template', string='Parent Product')

    # Normal Many2many, not computed
    variant_ids = fields.Many2many('product.product', string='Product Variants', store=True)
    # @api.model
    # def create(self, vals):
    #     record = super().create(vals)
    #     if record.product_id:
    #         variants = self.env['product.product'].search([
    #             ('product_tmpl_id', '=', record.product_id.id)
    #         ])
    #         record.variant_ids = [(6, 0, variants.ids)]
    #     return record
    @api.model
    def create(self, vals):
        record = super().create(vals)
        if record.product_id:
            # Get all variants of the parent template
            variants = self.env['product.product'].search([
                ('product_tmpl_id', '=', record.product_id.id)
            ])
            record.variant_ids = [(6, 0, variants.ids)]
            
            # ✅ Set the first variant as the 'name' (required Many2one)
            if variants:
                record.name = variants[0].id
        return record


    # @api.onchange('product_id')
    # def _onchange_product_id(self):
    #     for record in self:
    #         if record.product_id:
    #             print("-------------------------------------",record.product_id)
    #             # search all product variants of the template
    #             variants = self.env['product.product'].search([
    #                 ('product_tmpl_id', '=', record.product_id.id)
    #             ])
    #             # set Many2many values
    #             record.variant_ids = [(6, 0, variants.ids)]
    #         else:
    #             # clear the field
    #             record.variant_ids = [(5, 0, 0)]








class ModifiersGroups(models.Model):
    _name = 'modifiers.groups'
    _description = 'Modifiers Groups'

    name = fields.Char(string='Toppings', required=True)
    modifier_ids = fields.Many2many(
        'product.template', 'group_id', 'tmpl_id', string="Modifiers",
        domain=[('use_as_modifier', '=', True)])


class PosCateory(models.Model):
    _inherit = 'pos.category'

    is_modifier = fields.Boolean('Is Modifier Category?')
    modifier_ids = fields.One2many('pos.modifiers', 'pos_categoryid', string='Modifiers')


class ProductTemplate(models.Model):
    _inherit = 'product.template'

    is_modifier = fields.Boolean('Is Modifier Product?')
    use_as_modifier = fields.Boolean('Use as a Modifiers?')
    modifier_ids = fields.One2many('product.modifiers', 'product_id', string='Modifiers')
    modifier_grp_ids = fields.Many2many('modifiers.groups', string="Modifiers Groups")
    allow_portion = fields.Boolean('Display Pieces?')
    min_selector = fields.Integer('Min Selector', default=0)
    max_selector = fields.Integer('Max Selector', default=3)
    apply_selector = fields.Boolean('Apply Selector')
    slice_product_ids = fields.Many2many(
        'product.template', 'product_template_slice_rel', 'tmpl_id', 'slice_tmpl_id',
        string="Sides Products")

    def get_modifier(self):
        ProductProduct = self.env['product.product']
        for template in self:
            template.modifier_ids.unlink()
            modifier_ids = []
            templates = template.modifier_grp_ids.mapped('modifier_ids')
            domain = [
                ('product_tmpl_id', 'in', templates.ids),
            ]
            for variant in ProductProduct.search(domain):
                print('..........................variant.name',variant.name,variant.id,template.product_variant_id.id)
                modifier_ids.append(
                    (0, 0, {'name': variant.id, 'desc': variant.name, 'price': variant.lst_price,}))
                print('.................................................... modifier_ids.append',modifier_ids)
                modifier_ids.extend({'product_id' : template.product_variant_id.id})
                print('222.................................................... modifier_ids.append',modifier_ids)

            template.modifier_ids = modifier_ids

            product_search=ProductProduct.search([('product_tmpl_id','=',template.id)],limit=1)
            print('product_search',product_search)

       



class ProductAttribute(models.Model):
    _inherit = 'product.attribute'

    is_modifier = fields.Boolean('Is Modifier Attribute')



class PosOrderLine(models.Model):
    _inherit = "pos.order.line"

    selected_modifiers = fields.Json(string="Selected Modifiers")


class PosOrder(models.Model):
    _inherit = "pos.order"

    def _order_line_fields(self, line, session_id=None):
        res = super()._order_line_fields(line, session_id)
        vals = res[2]
        if line.get('selected_modifiers'):
            vals['selected_modifiers'] = line['selected_modifiers']
        return res


# class PosOrderLine(models.Model):
#     _inherit = "pos.order.line"  # ✅ Use `_inherit` instead of `_name` to extend

#     modifier_parent_id = fields.Char("Modifier Parent UID")
#     is_modifier = fields.Boolean("Is Modifier", default=False)


#     @api.model
#     def _order_line_fields(self, line, session_id=None):
#         res = super()._order_line_fields(line, session_id=session_id)

#         if 'modifier_parent_id' in line[2]:
#             res[2]['modifier_parent_id'] = line[2]['modifier_parent_id']
#         if 'is_modifier' in line[2]:
#             res[2]['is_modifier'] = line[2]['is_modifier']

#         print ("======================================================")
#         print("res",res)

#         return res


    # modifier_parent_id = fields.Many2one('pos.order.line', string='Modifier Parent Line')
    # modifier_line_ids = fields.One2many('pos.order.line', 'modifier_parent_id', string='Modifier Lines')

    # @api.model
    # def _is_field_accepted(self, field):
    #     # 👇 Ensure these fields are excluded from export (if needed)
    #     return field in self._fields and field not in ['modifier_parent_id', 'modifier_line_ids']


# class PosOrder(models.Model):
#     _inherit = 'pos.order'
#     def _link_combo_items(self, order_vals):
#         self.ensure_one()

#         # # Combo items handling (already present)
#         # lines = [l[2] for l in order_vals['lines'] if l[2].get('combo_parent_id') or l[2].get('combo_line_ids')]
#         # uuid_by_cid = {line['id']: line['uuid'] for line in lines}
#         # line_by_uuid = {line.uuid: line for line in self.lines.filtered_domain([("uuid", "in", [line['uuid'] for line in lines])])}

#         # for line in lines:
#         #     if line.get('combo_parent_id'):
#         #         line_by_uuid[line['uuid']].combo_parent_id = line_by_uuid[uuid_by_cid[line['combo_parent_id']]]

#         # 🔽 Modifier items handling
#         modifier_lines = [l[2] for l in order_vals['lines'] if l[2].get('parent_line_uid')]
#         if modifier_lines:
#             line_by_uid = {line.uid: line for line in self.lines if line.uid}
#             for line in modifier_lines:
#                 uid = line.get('uid')
#                 parent_uid = line.get('parent_line_uid')
#                 if uid in line_by_uid and parent_uid in line_by_uid:
#                     line_by_uid[uid].modifier_parent_id = line_by_uid[parent_uid].id

# class PosOrder(models.Model):
#     _inherit = 'pos.order'
         




#     @api.model
#     def _order_fields(self, ui_order):
#         process_line = partial(
#             self.env['pos.order.line']._order_line_fields,
#             session_id=ui_order['pos_session_id']
#         )
#         data = {
#             'user_id': ui_order['user_id'] or False,
#             'session_id': ui_order['pos_session_id'],
#             'lines': [process_line(l) for l in ui_order['lines']] if ui_order['lines'] else False,
#             'pos_reference': ui_order['name'],
#             'sequence_number': ui_order['sequence_number'],
#             'partner_id': ui_order['partner_id'] or False,
#             'date_order': ui_order['date_order'].replace('T', ' ')[:19],
#             'fiscal_position_id': ui_order['fiscal_position_id'],
#             'pricelist_id': ui_order.get('pricelist_id'),
#             'amount_paid': ui_order['amount_paid'],
#             'amount_total': ui_order['amount_total'],
#             'amount_tax': ui_order['amount_tax'],
#             'amount_return': ui_order['amount_return'],
#             'company_id': self.env['pos.session'].browse(ui_order['pos_session_id']).company_id.id,
#             'to_invoice': ui_order['to_invoice'] if "to_invoice" in ui_order else False,
#             'shipping_date': ui_order['shipping_date'] if "shipping_date" in ui_order else False,
#             'is_tipped': ui_order.get('is_tipped', False),
#             'tip_amount': ui_order.get('tip_amount', 0),
#             'access_token': ui_order.get('access_token', ''),
#             'ticket_code': ui_order.get('ticket_code', ''),
#             'last_order_preparation_change': ui_order.get('last_order_preparation_change', '{}'),
#         }

#         # Debug print
#         print("=== _order_fields return data ===")
#         print(data)

#         # Logger way (preferred for production)
#         _logger.info("POS Order Fields: %s", data)

#         return data
#     # def _order_fields(self, ui_order):
#     #     process_line = partial(self.env['pos.order.line']._order_line_fields, session_id=ui_order['pos_session_id'])
#     #     return {
#     #         'user_id':      ui_order['user_id'] or False,
#     #         'session_id':   ui_order['pos_session_id'],
#     #         'lines':        [process_line(l) for l in ui_order['lines']] if ui_order['lines'] else False,
#     #         'pos_reference': ui_order['name'],
#     #         'sequence_number': ui_order['sequence_number'],
#     #         'partner_id':   ui_order['partner_id'] or False,
#     #         'date_order':   ui_order['date_order'].replace('T', ' ')[:19],
#     #         'fiscal_position_id': ui_order['fiscal_position_id'],
#     #         'pricelist_id': ui_order.get('pricelist_id'),
#     #         'amount_paid':  ui_order['amount_paid'],
#     #         'amount_total':  ui_order['amount_total'],
#     #         'amount_tax':  ui_order['amount_tax'],
#     #         'amount_return':  ui_order['amount_return'],
#     #         'company_id': self.env['pos.session'].browse(ui_order['pos_session_id']).company_id.id,
#     #         'to_invoice': ui_order['to_invoice'] if "to_invoice" in ui_order else False,
#     #         'shipping_date': ui_order['shipping_date'] if "shipping_date" in ui_order else False,
#     #         'is_tipped': ui_order.get('is_tipped', False),
#     #         'tip_amount': ui_order.get('tip_amount', 0),
#     #         'access_token': ui_order.get('access_token', ''),
#     #         'ticket_code': ui_order.get('ticket_code', ''),
#     #         'last_order_preparation_change': ui_order.get('last_order_preparation_change', '{}'),
#     #     }

#     @api.model
#     def _process_order(self, order, draft, existing_order):
#         """Create or update an pos.order from a given dictionary.

#         :param dict order: dictionary representing the order.
#         :param bool draft: Indicate that the pos_order is not validated yet.
#         :param existing_order: order to be updated or False.
#         :type existing_order: pos.order.
#         :returns: id of created/updated pos.order
#         :rtype: int
#         """
#         order = order['data']
#         pos_session = self.env['pos.session'].browse(order['pos_session_id'])
#         if pos_session.state == 'closing_control' or pos_session.state == 'closed':
#             order['pos_session_id'] = self._get_valid_session(order).id

#         if order.get('partner_id'):
#             partner_id = self.env['res.partner'].browse(order['partner_id'])
#             if not partner_id.exists():
#                 order.update({
#                     "partner_id": False,
#                     "to_invoice": False,
#                 })
#         pos_order = False
#         if not existing_order:
#             pos_order = self.create(self._order_fields(order))
#         else:
#             pos_order = existing_order
#             pos_order.lines.unlink()
#             order['user_id'] = pos_order.user_id.id
#             pos_order.write(self._order_fields(order))

#         pos_order._link_combo_items(order)
#         pos_order = pos_order.with_company(pos_order.company_id)
#         self = self.with_company(pos_order.company_id)
#         self._process_payment_lines(order, pos_order, pos_session, draft)

#         pos_session._remove_capture_content(order)

#         return pos_order._process_saved_order(draft)    



#         # def _link_combo_items(self, order_vals):
#         #     self.ensure_one()

#         #     # only lines that declare a parent
#         #     modifier_lines = [l[2] for l in order_vals['lines'] if l[2].get('parent_line_uuid')]
#         #     if not modifier_lines:
#         #         return

#         #     # map DB records by their uuid column
#         #     line_by_uuid = {line.uuid: line for line in self.lines if line.uuid}

#         #     for lvals in modifier_lines:
#         #         child_uuid = lvals.get('uuid')
#         #         parent_uuid = lvals.get('parent_line_uuid')
#         #         child = line_by_uuid.get(child_uuid)
#         #         parent = line_by_uuid.get(parent_uuid)
#         #         if child and parent:
#         #             child.write({'modifier_parent_id': parent.id})
