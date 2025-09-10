{
    'name': "POS productModifiers",
    'version': '1.1',
    'category': 'Point of Sale',
    'depends': ['sale', 'point_of_sale', 'pos_restaurant'],
    'data': [
        'security/ir.model.access.csv',
        "views/pos_modifier_view.xml",
        'views/product_view.xml',
        # 'views/pos_config_view.xml',
    ],
    # 'images': ['static/description/banner.gif'],
    'assets': {
        'point_of_sale._assets_pos': [
        
            "pos_modify/static/src/js/pos_stors.js",
             "pos_modify/static/src/js/popup.js",
            "pos_modify/static/src/js/modifier_product_popup.js",
            "pos_modify/static/src/xml/ModifierProductPopup.xml",
            # "pos_modify/static/src/js/product_screen.js",
            "pos_modify/static/src/js/order.js",
            "pos_modify/static/src/css/modifiers.css",
            # "pos_modify/static/src/xml/orederline.xml",


            'pos_modify/static/src/js/product_modifier_patch.js',









        ]
          
 
 
    },
    'installable': True,
    'application': True,
    'price': 200,
    'currency': 'EUR',
    'live_test_url': 'https://www.youtube.com/watch?v=xDkKGwMbXKU&t=3s',
}