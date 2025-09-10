from odoo import fields, models



class Session(models.Model):
    _name="session.pos"
    _description = "POS Session Details"

    name = fields.Char(string="Name")
    age = fields.Integer(string="Age")
    address = fields.Char(string="Address")
    gender = fields.Selection([
    ('male', 'Male'),
    ('female', 'Female'),
    ('other', 'Other'),
], string="Gender", required=True)

