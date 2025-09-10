# -*- coding: utf-8 -*-
from contextlib import closing
from datetime import datetime
from subprocess import Popen, PIPE
import base64
import hashlib
import itertools
import json
import logging
import os
import re
import textwrap
import uuid

import psycopg2
try:
    import sass as libsass
except ImportError:
    # If the `sass` python library isn't found, we fallback on the
    # `sassc` executable in the path.
    libsass = None

from odoo import release, SUPERUSER_ID
from odoo.http import request
from odoo.modules.module import get_resource_path
from odoo.tools import func, misc, transpile_javascript, is_odoo_module, SourceMapGenerator, profiler
from odoo.tools.misc import file_open, html_escape as escape
from odoo.tools.pycompat import to_text
from odoo.addons.base.models.assetsbundle import AssetsBundle
# /home/kaushik/workspace/odoo/community/15.0/odoo/addons/base/models/assetsbundle.py


_logger = logging.getLogger(__name__)

EXTENSIONS = (".js", ".css", ".scss", ".sass", ".less")


class AssetsBundleCustom(AssetsBundle):

    def _get_asset_url_values(self, id, unique, extra, name, sep, extension):  # extra can contain direction or/and website
        if 'point_of_sale.assets' in name and 'rtl/' in extra:
            extra = extra.replace('rtl/', '')
        return {
            'id': id,
            'unique': unique,
            'extra': extra,
            'name': name,
            'sep': sep,
            'extension': extension,
        }

    def get_debug_asset_url(self, extra='', name='%', extension='%'):
        modify_url = f"/web/assets/debug/{extra}{name}{extension}"
        if 'point_of_sale.assets' in name and 'rtl/' in extra:
            modify_url = f"/web/assets/debug/{name}{extension}"
        return modify_url

AssetsBundle._get_asset_url_values = AssetsBundleCustom._get_asset_url_values
AssetsBundle.get_debug_asset_url = AssetsBundleCustom.get_debug_asset_url
