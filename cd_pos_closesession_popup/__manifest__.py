{
    'name': "Pos Close Session Popup",
    'summary': """ Pos Kitchen Print Receipt.""",
    'description': """
               Invisible the close session popup Expected amount details and related amounts fileds in the close session popup screen.
                """,
    'author': 'Vengateshwaran.S',
    'company': 'Cielo Digital Solutions',
    'license':'OPL-1',	
    'category': 'Pos',
    'version': '17.0',
    'depends': ['point_of_sale','pos_restaurant','base','bus'],
    'data': [],
    'assets': {
        'point_of_sale._assets_pos': [  
            "cd_pos_closesession_popup/static/src/xml/closepopup.xml",
        ],
   
    }   
}