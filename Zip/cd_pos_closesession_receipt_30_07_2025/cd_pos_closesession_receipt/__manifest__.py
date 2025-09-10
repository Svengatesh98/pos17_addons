{
    'name': "POS Close Session Popup",
    'summary': "Custom POS Session Close with Report Print",
    'description': """
        Customize the POS Close Session popup.
        Hides expected amount fields and prints a custom session closing report.
    """,
    'author': "Vengateshwaran S",
    'company': "Cielo Digital Solutions",
    'license': "OPL-1",
    'category': "Point of Sale",
    'version': "17.0",
    'depends': ['point_of_sale', 'pos_restaurant'],
    'data': [
        "views/report.xml",
        "views/report_action.xml",
    ],
    'assets': {
        'point_of_sale._assets_pos': [
                # "cd_pos_closesession_popup/static/src/js/close_receipt_screen.js",
                "cd_pos_closesession_popup/static/src/js/close_receipt.js",
                "cd_pos_closesession_popup/static/src/xml/pos_custom_screen.xml",
                "cd_pos_closesession_popup/static/src/xml/close_receipt.xml",
            
                "cd_pos_closesession_popup/static/src/xml/CloseSessionReceipt.xml",
                "cd_pos_closesession_popup/static/src/js/sale_details_button.js",
                "cd_pos_closesession_popup/static/src/js/session_report.js",
                
                "cd_pos_closesession_popup/static/src/xml/daily_sales_details.xml",
                "cd_pos_closesession_popup/static/src/xml/closepopup.xml",
                "cd_pos_closesession_popup/static/src/css/close_receipt_screen.css",
         ],
    },
    'installable': True,
    'auto_install': False,
    'application': False,
}
