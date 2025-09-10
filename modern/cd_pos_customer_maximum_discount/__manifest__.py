{
    'name': "Pos Customer Maximum Discount",
    'summary': """ Pos Customer Maximum Discount.""",
    'description': """
        Pos Custom Icon.
    """,
    'author': 'Vengateshwaran.S',
    'company': 'Cielo Digital Solutions',
    'license':'OPL-1',	
    'category': 'Pos',
    'version': '17.0',
    'depends': ['point_of_sale','pos_restaurant','base','bus'],
   
    'data': [
        "views/pos_config.xml",
       
    ],
    'assets': {
        'point_of_sale._assets_pos': [  
           "cd_pos_customer_maximum_discount/static/src/js/partnerdetaillist.js",
            "cd_pos_customer_maximum_discount/static/src/xml/partner_discount_header.xml",
            "cd_pos_customer_maximum_discount/static/src/js/paymentdetailscreen.js",
            "cd_pos_customer_maximum_discount/static/src/js/quantity.js",
            "cd_pos_customer_maximum_discount/static/src/xml/total_quantity.xml",
            "cd_pos_customer_maximum_discount/static/src/xml/order_receipt.xml",
            "cd_pos_customer_maximum_discount/static/src/js/model.js",
        ],
    'web.assets_backend': [
        "cd_pos_customer_maximum_discount/static/src/css/navbar.css"
     
    ],
    }   
}
