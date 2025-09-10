
{
    'name': "POS Pizza Modifiers",

    'summary': 'This Module is a useful odoo addons for customizing your POS Restaurant sales for Pizza and other foods. | Pizza Modifiers | Custmize Pizza | Product Modifiers | PoS Pizza',
    'description': """
    This Module is a useful odoo addons for customizing your POS Restaurant sales for Pizza and other foods.
    =================
    1.1 [IMP] compatible with pos restaurant module.
    """,
    'license': 'OPL-1',
    'author': "Kanak Infosystem LLP",
    'website': "https://kanakinfosystems.com",
    'category': 'Point of Sale',
    'depends': ['sale','point_of_sale', 'pos_restaurant','base'],
    'data': [
        'security/ir.model.access.csv',
        'views/modifires_view.xml',
        'views/pos_config_view.xml',
    ],

    'assets': {
        'point_of_sale._assets_pos': [

            # 'pos_modifiers/static/src/custom/js/pop.js',
            # 'pos_modifiers/static/src/custom/js/ProductPreviewPopup.js',
            # 'pos_modifiers/static/src/custom/xml/product_popup.xml',

            "pos_modifiers/static/src/js/button.js",
            "pos_modifiers/static/src/js/db.js",
             "pos_modifiers/static/src/js/screens/productscreen/productscreen.js",
            "pos_modifiers/static/src/xml/popup.xml",
            "pos_modifiers/static/src/js/pos_store.js",
            "pos_modifiers/static/src/js/ModifierTablePopup.js",
            'pos_modifiers/static/src/xml/ModifierTablePopup.xml',
            "pos_modifiers/static/src/js/orderline.js",
            "pos_modifiers/static/src/xml/pos_orderline_modifier.xml",
             "pos_modifiers/static/src/js/model.js",


            # "pos_modifiers/static/src/js/modifier_popup.js",
            # "pos_modifiers/static/src/xml/select.xml",
            # "pos_modifiers/static/src/xml/select.xml",
            # "pos_modifiers/static/src/css/style.css",
            # "pos_modifiers/static/src/js/modifier_popup.js",
            # "cd_dinetakeaway/static/src/js/dine_in_button.js",
            # "cd_dinetakeaway/static/src/js/takeaway_button.js",
            # "cd_dinetakeaway/static/src/xml/control_button.xml",
            #  "cd_dinetakeaway/static/src/js/model.js",   
        ],
    } 
    # 'assets': {
    #     'point_of_sale._assets_pos': [
    #         'pos_modifiers/static/src/js/button.js'
    #         'pos_modifiers/static/src/xml/popup.xml',
    #     ],
    # },
}