# -*- coding: utf-8 -*-
# Part of Odoo. See LICENSE file for full copyright and licensing details.
from collections import defaultdict
from datetime import datetime
from functools import partial
from itertools import groupby
from markupsafe import Markup
from random import randrange

import base64
import logging
import psycopg2
import pytz
import re

from odoo import api, fields, models, tools, _
from odoo.tools import float_is_zero, float_round, float_repr, float_compare
from odoo.exceptions import ValidationError, UserError, AccessError
from odoo.osv.expression import AND

_logger = logging.getLogger(__name__)


class PosOrder(models.Model):
    _inherit = "pos.order"
 
    def _link_combo_items(self, order_vals):
        self.ensure_one()

        lines = [l[2] for l in order_vals['lines'] if l[2].get('modifier_parent_id') or l[2].get('modifier_line_ids')]
        uuid_by_cid = {line['id']: line['uuid'] for line in lines}
        line_by_uuid = {line.uuid: line for line in  self.lines.filtered_domain([("uuid", "in", [line['uuid'] for line in lines])])}

        for line in lines:
            if line.get('modifier_parent_id'):
                line_by_uuid[line['uuid']].modifier_parent_id = line_by_uuid[uuid_by_cid[line['modifier_parent_id']]]


    @api.model
    def _order_line_fields(self, line, session_id=None):
        values = super()._order_line_fields(line, session_id)
        if line.get('modifier_parent_uid'):
            values[2]['modifier_parent_uid'] = line['modifier_parent_uid']
        if line.get('is_modifier'):
            values[2]['is_modifier'] = line['is_modifier']
        return values
            

    

class PosOrderLine(models.Model):
    _name = "pos.order.line"

    uuid = fields.Char(string='Uuid', readonly=True, copy=False)
    modifier_parent_id = fields.Many2one('pos.order.line', string='Combo Parent')
    modifier_line_ids = fields.One2many('pos.order.line', 'modifier_parent_id', string='Combo Lines')

    @api.model
    def _is_field_accepted(self, field):
        return field in self._fields and not field in ['modifier_parent_id', 'modifier_line_ids']

   