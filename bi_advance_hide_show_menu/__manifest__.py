# -*- coding: utf-8 -*-
# Part of Odoo. See LICENSE file for full copyright and licensing details.
{
    'name': "All in one Hide Menu and Buttons - All Hide Menu, Button, Actions",
    'version': '17.0.0.3',
    "category" : "Extra Tools",
    'summary': 'Hide all in one Hide button hide action button hide create button hide duplicate button hide export button hide import button hide delete button hide edit button hide print button hide all button hide field hide any menu hide submenu hide menu hide report',
    "description": """

        All in one Hide Menu and Buttons in odoo,
        Hide Submenu and fields in odoo,
        Hide report in odoo,
        Hide/Show Create button in odoo,
        Hide/Show Edit button in odoo,
        Hide/Show Delete action button in odoo,
        Hide/Show Duplicate action button in odoo,
        Hide/Show Print button in odoo,
        Hide/Show Action button in odoo,
        Hide/Show Import button in odoo,
        Hide/Show Export button in odoo,

    """ , 
    'price': 25,
    'depends': ['web', 'base_import', 'base'],
    'data': [
        'security/groups.xml',
        'security/ir.model.access.csv',
        'views/res_user.xml',
        'views/res_group.xml',
        'views/ir_actions_report.xml',
        'views/view_ir_model_fields.xml',
    ],
    'assets': {
        'web.assets_backend': [
             'bi_advance_hide_show_menu/static/src/js/form.js',
             "bi_advance_hide_show_menu/static/src/js/hide_import_records.js",
             "bi_advance_hide_show_menu/static/src/js/factivemenu.js",
             "bi_advance_hide_show_menu/static/src/js/listcontroller.js",
             "bi_advance_hide_show_menu/static/src/js/kanabancontroller.js",
             "bi_advance_hide_show_menu/static/src/js/export_all.js",
             "bi_advance_hide_show_menu/static/src/js/cogmenu.js",
             "bi_advance_hide_show_menu/static/src/js/list_controller_action.js",
        ],


    },
    "license":'OPL-1',
    'installable': True,
    'auto_install': False,
}
