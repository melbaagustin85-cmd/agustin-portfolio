"""
WSGI config for Melba Agustin's Editorial Personal Portfolio.
Exposes both `application` (standard WSGI) and `app` (Vercel Python runtime).
"""

import os
from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

application = get_wsgi_application()
app = application
