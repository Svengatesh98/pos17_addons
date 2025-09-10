{
    'name': "Pos Kitchen Print Receipt",
    'summary': """ Pos Kitchen Print Receipt.""",
    'description': """
               When a new order is placed or updated, Odoo prints a kitchen receipt instantly for kitchen staff.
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
            "cd_pos_Kitchen_Receipt_Print/static/src/js/pos_kitchen_receipt_print_button.js",
            "cd_pos_Kitchen_Receipt_Print/static/src/xml/pos_kitchen_receipt_button.xml",
            "cd_pos_Kitchen_Receipt_Print/static/src/js/kitchen_receipt_screen.js",
            "cd_pos_Kitchen_Receipt_Print/static/src/xml/pos_custom_screen.xml",
            "cd_pos_Kitchen_Receipt_Print/static/src/js/KitchenReceipt.js",
            "cd_pos_Kitchen_Receipt_Print/static/src/xml/KitchenReceipt.xml",
            "cd_pos_Kitchen_Receipt_Print/static/src/js/actionpad_widget_patch.js",
             # "cd_pos_Kitchen_Receipt_Print/static/src/js/model.js",
            #  "cd_pos_Kitchen_Receipt_Print/static/src/xml/pos.xml",
          
         
        ],
   
    }   
}