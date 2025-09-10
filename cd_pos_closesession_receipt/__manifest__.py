{
    'name': "POS Close Session Reccipt/Report",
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
                "cd_pos_closesession_receipt/static/src/js/close_receipt.js",
                "cd_pos_closesession_receipt/static/src/js/session_report.js",
                "cd_pos_closesession_receipt/static/src/xml/close_receipt.xml",   
         ],
    },
    'installable': True,
    'auto_install': False,
    'application': False,
}
