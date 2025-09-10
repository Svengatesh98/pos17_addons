from odoo import api, fields, models, _
from odoo.exceptions import ValidationError

class PosModifier(models.Model):
    """
    This model is used to allow the pos user to create menus.
    This means that products can be grouped together and sold as a combo.

    ex: Create a product called `Burger Menu`
        - This product will have multiple combos associated with it, for ex:
            - Drinks - will contain the list of drinks from which the customer can choose
            - Main Course - will contain the list of main courses from which the customer can choose
            - Dessert - will contain the list of desserts from which the customer can choose
        The `Burger Menu` will have a certain price, for example 20$ and the rest of the
        products will be listed with a price of 0$.
        In the event that one of the products inside one of the combos is to be more expensive,
        this product will have a specific `combo_price` which will be added to the total price
    """
    _name = "pos.modifier"
    _description = "Product modifier choices"
    _order = "sequence, id"
    name = fields.Char(string="Name", required=True)
    modifier_line_ids = fields.One2many("pos.modifier.line", "modifier_id", string="Products in Modifier")
    num_of_products = fields.Integer("No of Products", compute="_compute_num_of_products")
    sequence = fields.Integer(copy=False)
    base_price = fields.Float(
        compute="_compute_base_price",
        string="Product Price",
        help="The value from which pro-rating of the component price is based. This is to ensure that whatever product the user chooses for a component, it will always be they same price."
    )



    @api.constrains('modifier_line_ids')
    def _check_pos_cross_product_ids(self):
        """This method for add cross product lines"""
        for rec in self:
            if len(rec.modifier_line_ids) < 0:
                raise ValidationError(_("Please add the cross products lines"))
            

    def get_cross_selling_products(self, product_id):
        """Returns all modifier products linked to this product via modifier_ids M2M field."""
        product = self.env['product.product'].browse(product_id)
        template = product.product_tmpl_id

        vals = []
        seen = set()

        parent_product_id = product_id
        parent_product_name = product.name  

        for modifier in template.modifier_ids:
            for line in modifier.modifier_line_ids:
                mod_product = line.product_id
                if mod_product.id != product_id and mod_product.id not in seen:
                    seen.add(mod_product.id)
                    vals.append({
                        'id': mod_product.id,
                        'image': f'/web/image?model=product.product&field=image_128&id={mod_product.id}',
                        'name': mod_product.name,
                        'symbol': mod_product.currency_id.symbol if mod_product.currency_id else '',
                        'price': mod_product.lst_price,
                        'selected': False,
                        'modifier_name': modifier.name,
                        'parent_product_id': parent_product_id, 
                        'parent_product_name': parent_product_name,
                        

                    })

        return vals


        

   
  



    # def get_cross_selling_products(self, product_id):
    #     """
    #     Getting the required values for the tables
    #      and return the values to that template
    #     """
    #     cross = self.env['pos.modifier'].search(
    #         [('modifier_line_ids', '=', product_id)])
    #     vals = []
    #     for rec in cross.modifier_line_ids:
    #         vals.append({
    #             'id': rec.product_id.id,
    #             'image': '/web/image?model=product.product&field=image_128&id='
    #                      + str(rec.product_id.id),
    #             'name': rec.product_id.name,
    #             'symbol': rec.product_id.cost_currency_id.symbol,
    #             'price': rec.product_id.lst_price,
    #             'selected': False})
    #     return vals

    @api.depends("modifier_line_ids")
    def _compute_num_of_products(self):
        """
        the read_group only returns info for the combos that have at least one line.
        This is normally fine, because all the combos will have at least one line.
        The problem is that this function is also run when the user creates a new combo,
        and at that point, the combo doesn't have any lines, so the read_group will return
        nothing and the function will fail to set the value of `num_of_products` to 0, thus
        resulting in an error.
        """
        for rec in self:
            rec.num_of_products = 0
        # optimization trick to count the number of products in each combo
        for modifier, num_of_products in self.env["pos.modifier.line"]._read_group([("modifier_id", "in", self.ids)], groupby=["modifier_id"], aggregates=["__count"]):
            modifier.num_of_products = num_of_products

    @api.constrains("modifier_line_ids")
    def _check_modifier_line_ids_not_null(self):
        if any(not rec.modifier_line_ids for rec in self):
            raise ValidationError(_("Please add products in combo."))

    @api.depends("modifier_line_ids")
    def _compute_base_price(self):
        for rec in self:
            # Use the lowest price of the combo lines as the base price
            rec.base_price = min(rec.modifier_line_ids.mapped("product_id.lst_price")) if rec.modifier_line_ids else 0



