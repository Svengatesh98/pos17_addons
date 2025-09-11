{
    'name': 'POS Customize Kanak',
    'version': '17.0.1.0',
    'description': """
Customer Select validation
    """,
    "category": "Point Of Sale",
    'license': 'OPL-1',
    "author": "Vengateshwaran.S",
    "company":"Cielo digital Solutions",
    "depends": ['point_of_sale','pos_restaurant','pos_hr','web'],
    'sequence': 400,
    'images': [],
    'data': [
        "security/ir.model.access.csv",
        "views/pos_order_view.xml",
        "views/pos_restaurant_view_form.xml",  
        # "views/backbutton.xml",
    ],
     'assets': {
        'point_of_sale._assets_pos': [
        # old
            # "cd_pos_restaurant_customize/static/src/custom/js/floor.js",
            # "cd_pos_restaurant_customize/static/src/custom/js/payment_screen.js",
            # "cd_pos_restaurant_customize/static/src/custom/js/product_screen.js",
            # "cd_pos_restaurant_customize/static/src/custom/js/floor_screen.js",
            # "cd_pos_restaurant_customize/static/src/custom/js/login_screen.js",
            # "cd_pos_restaurant_customize/static/src/custom/js/chrome.js",
            # "cd_pos_restaurant_customize/static/src/custom/js/model.js",
            # "cd_pos_restaurant_customize/static/src/custom/js/SaleTypeWidget.js",
            # "cd_pos_restaurant_customize/static/src/custom/js/sale_type_button.js",
            # "cd_pos_restaurant_customize/static/src/custom/js/saletypename.js",
            # "cd_pos_restaurant_customize/static/src/custom/xml/dialog_button.xml",
            # "cd_pos_restaurant_customize/static/src/custom/scss/custom.scss",
            #"cd_pos_restaurant_customize/static/src/custom/xml/pos.xml",
            
            # ##############################################################
            # "cd_pos_restaurant_customize/static/src/js/login_screen.js",
            # 'cd_pos_restaurant_customize/static/src/js/fls.js',
            # "cd_pos_restaurant_customize/static/src/js/saletype_widget.js",
            # 'cd_pos_restaurant_customize/static/src/js/pos_store.js',
            # 'cd_pos_restaurant_customize/static/src/xml/saletypewidget.xml',
            # "cd_pos_restaurant_customize/static/src/scss/custom.scss",
            # "cd_pos_restaurant_customize/static/src/js/ps.js",
            # "cd_pos_restaurant_customize/static/src/xml/ps.xml",
            ##################################################################


            "cd_pos_restaurant_customize/static/src/js/customerButton.js",
            "cd_pos_restaurant_customize/static/src/js/actionwidget.js",
            "cd_pos_restaurant_customize/static/src/js/backbutton.js",
            "cd_pos_restaurant_customize/static/src/js/navbar.js",
            "cd_pos_restaurant_customize/static/src/js/order.js",
            "cd_pos_restaurant_customize/static/src/js/paymentceen.js",
            'cd_pos_restaurant_customize/static/src/js/pos_store_patch.js',
            'cd_pos_restaurant_customize/static/src/js/saletypebutton.js',
            "cd_pos_restaurant_customize/static/src/js/receiptscreen.js",
            "cd_pos_restaurant_customize/static/src/js/session_dialog.js",
            "cd_pos_restaurant_customize/static/src/js/session_model.js",
            "cd_pos_restaurant_customize/static/src/js/partner.js",
            ## "cd_pos_restaurant_customize/static/src/js/productscreen.js",
            "cd_pos_restaurant_customize/static/src/js/Floorscreen.js",
            "cd_pos_restaurant_customize/static/src/xml/dialog_button.xml",
            "cd_pos_restaurant_customize/static/src/xml/navbar.xml",
            "cd_pos_restaurant_customize/static/src/xml/pos_receipt.xml",
                      
            'cd_pos_restaurant_customize/static/src/css/dialog.css', 
         ],
    },

    'installable': True,
    'application': False,
}