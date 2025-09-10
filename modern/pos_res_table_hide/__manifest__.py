{
    'name': "POS Restaurant Table Section Hide",
    'version': '17.0.0.0',
    'category': 'Point of Sale',
    'summary': 'Hide the POS restaurant table screen and directly load the product screen if not required.',
    'description': """
        This module allows you to hide the POS restaurant floor/table screen and directly open the product screen when a POS session is started. 
        It is useful for configurations where restaurant-style table management is not needed even if the POS is using the restaurant module.
    """,
    'author': 'Vengateshwaran S.',
    'company': "Cielo Digital Solutions Limited",
    'depends': ['base', 'point_of_sale', 'pos_restaurant'],
    'data': [
        'views/pos_config_view.xml',
    ],
    'assets': {
        'point_of_sale._assets_pos': [
             "pos_res_table_hide/static/src/js/session.js",
             "pos_res_table_hide/static/src/js/floor_to_product_screen_patch.js",
             "pos_res_table_hide/static/src/js/receiptscreen.js",
             "pos_res_table_hide/static/src/js/navbar.js",
             "pos_res_table_hide/static/src/css/dialog1.css",
             'pos_res_table_hide/static/src/xml/pos_navbar_override.xml',
            # "pos_res_table_hide/static/src/js/floorscreen.js",
            # "pos_res_table_hide/static/src/xml/floorscreen.xml"
        ],
    },
    'license': 'OPL-1',
    'installable': True,
    'application': False,
    'auto_install': False,
}
