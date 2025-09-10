{
    'name': "POS Restaurant Table ",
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
        "security/ir.model.access.csv",
        # "views/pos_order_view.xml",
    ],
    'assets': {
        'point_of_sale._assets_pos': [
            "pos_res_customize/static/src/js/pos_store.js",
            "pos_res_customize/static/src/js/floor_screen.js",
            "pos_res_customize/static/src/js/sale_type_popup.js",
            "pos_res_customize/static/src/js/oreder_model.js",
            "pos_res_customize/static/src/js/paymentceen.js",
            "pos_res_customize/static/src/xml/sale_type.xml",
            "pos_res_customize/static/src/xml/paymentscreen.xml",
            "pos_res_customize/static/src/xml/pos_receipt.xml",

            # "pos_res_customize/static/src/js/pos_store_patch.js",

            # "pos_res_customize/static/src/js/productscreen.js"
            #  "pos_res_customize/static/src/js/saletypeservice.js",
            

        
            
        ],
    },
    'license': 'OPL-1',
    'installable': True,
    'application': False,
    'auto_install': False,
}