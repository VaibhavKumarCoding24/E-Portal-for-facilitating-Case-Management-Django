# Run this script to create demo data: python manage_demo_data.py
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'case_portal.settings')
django.setup()

from django.contrib.auth.models import User
from cases.models import UserProfile, Case, Hearing, Document, Notification
from datetime import datetime, timedelta
from django.utils import timezone

# Create demo users
def create_demo_users():
    users_data = [
        ('client@test.com', 'John', 'Doe', 'password123', 'client'),
        ('lawyer@test.com', 'Sarah', 'Smith', 'password123', 'lawyer'),
        ('judge@test.com', 'Judge', 'Brown', 'password123', 'judge'),
        ('staff@test.com', 'Court', 'Staff', 'password123', 'staff'),
        ('admin@test.com', 'Admin', 'User', 'password123', 'admin'),
    ]
    
    for email, first_name, last_name, password, role in users_data:
        if not User.objects.filter(username=email).exists():
            user = User.objects.create_user(
                username=email,
                email=email,
                password=password,
                first_name=first_name,
                last_name=last_name
            )
            UserProfile.objects.create(user=user, role=role)
            print(f"Created user: {email} ({role})")
        else:
            print(f"User {email} already exists")

# Create demo cases
def create_demo_cases():
    client = User.objects.get(username='client@test.com')
    lawyer = User.objects.get(username='lawyer@test.com')
    judge = User.objects.get(username='judge@test.com')
    
    cases_data = [
        {
            'case_number': 'CASE-2024-001',
            'case_type': 'civil',
            'case_title': 'Smith v. Johnson - Property Dispute',
            'description': 'A property boundary dispute between two neighboring properties.',
            'defendant_details': 'Michael Johnson',
            'defendant_lawyer': 'Robert Wilson, Esq.'
        },
        {
            'case_number': 'CASE-2024-002',
            'case_type': 'family',
            'case_title': 'Doe Custody Matter',
            'description': 'Child custody and support determination.',
            'defendant_details': 'Jane Doe',
            'defendant_lawyer': 'Emily Davis, Esq.'
        },
        {
            'case_number': 'CASE-2024-003',
            'case_type': 'commercial',
            'case_title': 'ABC Corp v. XYZ LLC - Contract Breach',
            'description': 'Alleged breach of commercial contract.',
            'defendant_details': 'XYZ LLC',
            'defendant_lawyer': 'David Martinez, Esq.'
        },
    ]
    
    for case_data in cases_data:
        if not Case.objects.filter(case_number=case_data['case_number']).exists():
            case = Case.objects.create(
                case_number=case_data['case_number'],
                case_type=case_data['case_type'],
                case_title=case_data['case_title'],
                description=case_data['description'],
                defendant_details=case_data['defendant_details'],
                defendant_lawyer=case_data['defendant_lawyer'],
                plaintiff_client=client,
                plaintiff_lawyer=lawyer,
                judge=judge,
                status='scheduled'
            )
            print(f"Created case: {case_data['case_number']}")
        else:
            print(f"Case {case_data['case_number']} already exists")

# Create demo hearings
def create_demo_hearings():
    judge = User.objects.get(username='judge@test.com')
    cases = Case.objects.all()
    
    for i, case in enumerate(cases):
        hearing_date = timezone.now() + timedelta(days=i*7 + 14)
        if not Hearing.objects.filter(case=case).exists():
            hearing = Hearing.objects.create(
                case=case,
                hearing_date=hearing_date,
                hearing_room=f'Room {100 + i}',
                judge=judge,
                status='scheduled',
                description=f'Hearing for {case.case_number}'
            )
            print(f"Created hearing for case: {case.case_number}")
        else:
            print(f"Hearing for case {case.case_number} already exists")

# Create demo notifications
def create_demo_notifications():
    client = User.objects.get(username='client@test.com')
    case = Case.objects.first()
    
    notifications_data = [
        ('Case Filed', 'Your case has been successfully filed.', 'success', case),
        ('Hearing Scheduled', 'Your hearing has been scheduled for next week.', 'info', case),
        ('Document Uploaded', 'A new document has been uploaded to your case.', 'info', case),
    ]
    
    for title, message, notif_type, related_case in notifications_data:
        if not Notification.objects.filter(title=title, user=client).exists():
            Notification.objects.create(
                user=client,
                title=title,
                message=message,
                notification_type=notif_type,
                related_case=related_case
            )
            print(f"Created notification: {title}")
        else:
            print(f"Notification {title} already exists")

if __name__ == '__main__':
    print("Creating demo data...")
    create_demo_users()
    create_demo_cases()
    create_demo_hearings()
    create_demo_notifications()
    print("Demo data created successfully!")
