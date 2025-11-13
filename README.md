# Case Management e-Portal

A comprehensive Django-based e-Portal system for facilitating case management hearings of various types of cases. The system streamlines case management with digital scheduling, document management, and real-time updates.

## Quick Start

**IMPORTANT: See `SETUP_INSTRUCTIONS.md` for detailed step-by-step setup guide.**

### Fast Setup (3 Commands)
\`\`\`bash
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
\`\`\`

Then visit: http://localhost:8000

## Features

- **Multi-Role Authentication**: Support for 5 user roles (Client, Lawyer, Judge, Court Staff, Admin)
- **Case Management**: Complete case lifecycle management with multiple case types
- **Hearing Scheduling**: Digital scheduling and management of court hearings
- **Document Management**: Upload, organize, and manage case documents
- **Real-time Notifications**: System notifications for important updates
- **Admin Dashboard**: Comprehensive admin panel for system management
- **Responsive Design**: Works on all devices with modern UI

## Demo Credentials

After running `python manage_demo_data.py`:

| Role | Username | Password |
|------|----------|----------|
| Client | client@test.com | password123 |
| Lawyer | lawyer@test.com | password123 |
| Judge | judge@test.com | password123 |
| Court Staff | staff@test.com | password123 |
| Admin | admin@test.com | password123 |

## Common Issues & Solutions

### "OperationalError: no such table: cases_userprofile"
**Cause:** Database tables not created  
**Fix:** Run `python manage.py migrate`

### Registration Not Working
**Cause:** Missing database migrations  
**Fix:** Run `python manage.py migrate` before registering

### UI Looks Different
**Cause:** Static files not loading properly  
**Fix:** 
\`\`\`bash
python manage.py collectstatic --noinput
\`\`\`

### Can't Login After Registration
**Cause:** UserProfile not created automatically  
**Fix:** This is now handled automatically in the registration view

## Project Structure

\`\`\`
case-portal/
├── case_portal/          # Project settings
│   ├── settings.py      # Django settings
│   ├── urls.py          # Main URL configuration
│   └── wsgi.py          # WSGI application
├── cases/               # Main Django app
│   ├── migrations/      # Database migrations (IMPORTANT!)
│   ├── models.py        # Database models
│   ├── views.py         # View functions
│   ├── forms.py         # Django forms
│   ├── urls.py          # App URL configuration
│   └── admin.py         # Admin interface
├── templates/           # HTML templates
│   └── cases/          # App-specific templates
├── static/             # Static files (CSS, JS)
├── media/              # User uploads
├── manage.py           # Django management
├── requirements.txt    # Dependencies
└── SETUP_INSTRUCTIONS.md  # Detailed setup guide
\`\`\`

## Detailed Setup Guide

See `SETUP_INSTRUCTIONS.md` for complete installation instructions.

## Technology Stack

- **Backend**: Django 4.2.7
- **Database**: SQLite3 (easily upgradeable to PostgreSQL)
- **Frontend**: HTML5, CSS3, Bootstrap 5
- **Icons**: Font Awesome 6
- **Authentication**: Django built-in auth

## Usage Guide

### For Clients
- Login with client credentials
- View assigned cases in dashboard
- Check upcoming hearings
- Download case documents
- Receive notifications

### For Lawyers
- Manage client cases
- Upload case documents
- Communicate through case notes
- Track hearing schedules

### For Judges
- View assigned cases
- Schedule and manage hearings
- Update case status
- Review hearing outcomes

### For Court Staff
- Monitor all cases and hearings
- Manage court operations
- Administrative tasks

### For Admin
- Manage all users and roles
- Monitor system activity
- Configure system settings
- View comprehensive reports

## Database Models

- **UserProfile**: User roles and professional details
- **Case**: Legal cases with all metadata
- **Hearing**: Hearing schedules and management
- **Document**: Case documents and file management
- **Notification**: System notifications

## Security Features

- CSRF Protection
- Secure password hashing (Django default)
- Role-based access control
- Authentication required for all pages
- Secure file uploads with validation

## Deployment Options

### Option 1: Local Development Server
\`\`\`bash
python manage.py runserver
\`\`\`

### Option 2: Production (Gunicorn + Nginx)
\`\`\`bash
gunicorn case_portal.wsgi:application
\`\`\`

### Option 3: Cloud Deployment
- Heroku: Add Procfile and push to Heroku
- AWS: Use Elastic Beanstalk or EC2
- DigitalOcean: Deploy on App Platform

## Advanced Configuration

### Using PostgreSQL Instead of SQLite

1. Install PostgreSQL:
\`\`\`bash
pip install psycopg2-binary
\`\`\`

2. Update `settings.py`:
\`\`\`python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'case_portal_db',
        'USER': 'your_db_user',
        'PASSWORD': 'your_db_password',
        'HOST': 'localhost',
        'PORT': '5432',
    }
}
\`\`\`

3. Run migrations:
\`\`\`bash
python manage.py migrate
\`\`\`

## Maintenance Commands

### Reset Database
\`\`\`bash
rm db.sqlite3
python manage.py migrate
python manage_demo_data.py
\`\`\`

### Create Superuser
\`\`\`bash
python manage.py createsuperuser
\`\`\`

### Make New Migrations
\`\`\`bash
python manage.py makemigrations
python manage.py migrate
\`\`\`

### Collect Static Files
\`\`\`bash
python manage.py collectstatic
\`\`\`

## Support

For issues or questions:
1. Check `SETUP_INSTRUCTIONS.md` first
2. Review common issues in this README
3. Check Django documentation at docs.djangoproject.com

## License

This project is proprietary and confidential.

## Version

Version 1.0.0 - Initial Release
