from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone

USER_ROLES = [
    ('client', 'Client'),
    ('lawyer', 'Lawyer'),
    ('judge', 'Judge'),
    ('staff', 'Court Staff'),
    ('admin', 'Administrator'),
]

CASE_TYPES = [
    ('civil', 'Civil'),
    ('criminal', 'Criminal'),
    ('family', 'Family'),
    ('commercial', 'Commercial'),
]

CASE_STATUS = [
    ('filed', 'Filed'),
    ('in_progress', 'In Progress'),
    ('scheduled', 'Scheduled for Hearing'),
    ('hearing', 'Hearing'),
    ('judgment', 'Judgment'),
    ('closed', 'Closed'),
]

HEARING_STATUS = [
    ('scheduled', 'Scheduled'),
    ('in_progress', 'In Progress'),
    ('completed', 'Completed'),
    ('cancelled', 'Cancelled'),
    ('postponed', 'Postponed'),
]

DOCUMENT_TYPES = [
    ('petition', 'Petition'),
    ('response', 'Response'),
    ('evidence', 'Evidence'),
    ('order', 'Order'),
    ('judgment', 'Judgment'),
    ('other', 'Other'),
]

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    role = models.CharField(max_length=20, choices=USER_ROLES, default='client')
    phone = models.CharField(max_length=20, blank=True)
    address = models.TextField(blank=True)
    bar_license = models.CharField(max_length=50, blank=True)
    court_id = models.CharField(max_length=50, blank=True)
    
    def __str__(self):
        return f"{self.user.get_full_name()} - {self.get_role_display()}"

class Case(models.Model):
    case_number = models.CharField(max_length=50, unique=True)
    case_type = models.CharField(max_length=20, choices=CASE_TYPES)
    case_title = models.CharField(max_length=255)
    status = models.CharField(max_length=20, choices=CASE_STATUS, default='filed')
    description = models.TextField()
    filing_date = models.DateTimeField(auto_now_add=True)
    judge = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='judged_cases')
    
    # Parties involved
    plaintiff_client = models.ForeignKey(User, on_delete=models.CASCADE, related_name='plaintiff_cases')
    defendant_details = models.CharField(max_length=255)
    
    plaintiff_lawyer = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='client_cases')
    defendant_lawyer = models.CharField(max_length=255, blank=True)
    
    notes = models.TextField(blank=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-filing_date']
    
    def __str__(self):
        return f"{self.case_number} - {self.case_title}"

class Hearing(models.Model):
    case = models.ForeignKey(Case, on_delete=models.CASCADE, related_name='hearings')
    hearing_date = models.DateTimeField()
    hearing_room = models.CharField(max_length=50)
    judge = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='hearings')
    status = models.CharField(max_length=20, choices=HEARING_STATUS, default='scheduled')
    description = models.TextField(blank=True)
    participants = models.ManyToManyField(User, related_name='hearing_participations', blank=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['hearing_date']
    
    def __str__(self):
        return f"Hearing for {self.case.case_number} - {self.hearing_date.strftime('%Y-%m-%d')}"

class Document(models.Model):
    case = models.ForeignKey(Case, on_delete=models.CASCADE, related_name='documents')
    document_type = models.CharField(max_length=20, choices=DOCUMENT_TYPES)
    title = models.CharField(max_length=255)
    file = models.FileField(upload_to='case_documents/%Y/%m/%d/')
    uploaded_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='uploaded_documents')
    description = models.TextField(blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-uploaded_at']
    
    def __str__(self):
        return f"{self.title} - {self.case.case_number}"

class Notification(models.Model):
    NOTIFICATION_TYPES = [
        ('info', 'Information'),
        ('warning', 'Warning'),
        ('success', 'Success'),
        ('error', 'Error'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notifications')
    title = models.CharField(max_length=255)
    message = models.TextField()
    notification_type = models.CharField(max_length=20, choices=NOTIFICATION_TYPES, default='info')
    is_read = models.BooleanField(default=False)
    related_case = models.ForeignKey(Case, on_delete=models.SET_NULL, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.title} - {self.user.get_full_name()}"
