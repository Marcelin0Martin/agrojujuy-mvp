import os
from pathlib import Path

try:
    from dotenv import load_dotenv
except ImportError:
    load_dotenv = None

try:
    import dj_database_url
except ImportError:
    dj_database_url = None

BASE_DIR = Path(__file__).resolve().parent.parent

if load_dotenv is not None:
    load_dotenv(BASE_DIR / '.env')

# Seguridad y entorno (valores por defecto seguros para desarrollo local)
SECRET_KEY = os.environ.get(
    'SECRET_KEY',
    os.environ.get('DJANGO_SECRET_KEY', 'agrojujuy-secret-key-production-mvp-2026-secure')
)

DEBUG = os.environ.get(
    'DEBUG',
    os.environ.get('DJANGO_DEBUG', 'True')
).strip().lower() in ('true', '1', 'yes', 'on')

# Configuración de ALLOWED_HOSTS para local y Render
ALLOWED_HOSTS = ['localhost', '127.0.0.1', 'testserver']

RENDER_EXTERNAL_HOSTNAME = os.environ.get('RENDER_EXTERNAL_HOSTNAME')
if RENDER_EXTERNAL_HOSTNAME:
    ALLOWED_HOSTS.append(RENDER_EXTERNAL_HOSTNAME)

EXTRA_ALLOWED_HOSTS = os.environ.get('ALLOWED_HOSTS', '')
if EXTRA_ALLOWED_HOSTS:
    for host in EXTRA_ALLOWED_HOSTS.split(','):
        host_clean = host.strip()
        if host_clean and host_clean not in ALLOWED_HOSTS:
            ALLOWED_HOSTS.append(host_clean)

# Application definition
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    
    # Aplicaciones del dominio AgroJujuy
    'application.users.apps.UsersConfig',
    'application.tickets.apps.TicketsConfig',
    'application.community.apps.CommunityConfig',
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'config.middleware.IsolatedSessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
    'config.middleware.OWASPSecurityHeadersMiddleware',
]

ROOT_URLCONF = 'config.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [BASE_DIR / 'templates'],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
                'config.context_processors.global_roles_context',
            ],
        },
    },
]

WSGI_APPLICATION = 'config.wsgi.application'

# Database: PostgreSQL en Neon (vía DATABASE_URL) con fallback automático a SQLite local (db.sqlite3)
DATABASE_URL = os.environ.get('DATABASE_URL', '').strip()

if DATABASE_URL and dj_database_url is not None:
    DATABASES = {
        'default': dj_database_url.config(
            default=DATABASE_URL,
            conn_max_age=600,
            ssl_require=True,
        )
    }
else:
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.sqlite3',
            'NAME': BASE_DIR / 'db.sqlite3',
        }
    }

# Modelo de Usuario Personalizado según SDD
AUTH_USER_MODEL = 'users.CustomUser'

# Backend de Autenticación Personalizado (Soporte de Matrícula CIAPAJ para Profesionales + Usuario/Email para Productor/Admin)
AUTHENTICATION_BACKENDS = [
    'application.users.backends.AgroJujuyAuthBackend',
    'django.contrib.auth.backends.ModelBackend',
]

# Caché del Servidor para estado de interfaz y notificaciones (conserva intacto el DER relacional)
CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.filebased.FileBasedCache',
        'LOCATION': BASE_DIR / '.server_cache',
        'TIMEOUT': 60 * 60 * 24 * 30,  # 30 días de persistencia en servidor
        'OPTIONS': {
            'MAX_ENTRIES': 2000,
        }
    }
}

# Configuración de Aislamiento de Sesiones (/admin/ separado de la web principal)
SESSION_COOKIE_NAME = 'agrojujuy_web_sessionid'
SESSION_COOKIE_PATH = '/'
ADMIN_SESSION_COOKIE_NAME = 'agrojujuy_admin_sessionid'
ADMIN_SESSION_COOKIE_PATH = '/admin/'
SESSION_COOKIE_HTTPONLY = True
SESSION_COOKIE_SAMESITE = 'Lax'
CSRF_COOKIE_SAMESITE = 'Lax'
X_FRAME_OPTIONS = 'DENY'
SECURE_CONTENT_TYPE_NOSNIFF = True

# Password validation según SDD
AUTH_PASSWORD_VALIDATORS = [
    {
        'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator',
        'OPTIONS': {'min_length': 8},
    },
    {
        'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator',
    },
]

LANGUAGE_CODE = 'es-ar'
TIME_ZONE = 'America/Argentina/Jujuy'
USE_I18N = True
USE_TZ = True

# Archivos estáticos y WhiteNoise (compatible con Django 5/6)
STATIC_URL = '/static/'
STATICFILES_DIRS = [BASE_DIR / 'static']
STATIC_ROOT = BASE_DIR / 'staticfiles'

STORAGES = {
    'default': {
        'BACKEND': 'django.core.files.storage.FileSystemStorage',
    },
    'staticfiles': {
        'BACKEND': 'whitenoise.storage.CompressedManifestStaticFilesStorage',
    },
}

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

LOGIN_URL = 'login'
LOGIN_REDIRECT_URL = 'inicio'
LOGOUT_REDIRECT_URL = 'inicio'

# Configuración de Correo para Recuperación de Contraseña con Tokens de Un Solo Uso
EMAIL_BACKEND = os.environ.get('EMAIL_BACKEND', 'django.core.mail.backends.console.EmailBackend')
DEFAULT_FROM_EMAIL = 'no-reply@agrojujuy.gob.ar'
PASSWORD_RESET_TIMEOUT = 3600  # 1 hora de validez para tokens de un solo uso (OWASP ASVS L2)
