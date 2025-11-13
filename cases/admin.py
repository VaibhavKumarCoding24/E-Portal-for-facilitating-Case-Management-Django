from django.contrib import admin
from .models import UserProfile, Case, Hearing, Document, Notification

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'role', 'phone')
    list_filter = ('role',)
    search_fields = ('user__username', 'user__email')

@admin.register(Case)
class CaseAdmin(admin.ModelAdmin):
    list_display = ('case_number', 'case_title', 'status', 'case_type', 'judge', 'filing_date')
    list_filter = ('status', 'case_type', 'filing_date')
    search_fields = ('case_number', 'case_title')
    readonly_fields = ('filing_date', 'updated_at')

@admin.register(Hearing)
class HearingAdmin(admin.ModelAdmin):
    list_display = ('case', 'hearing_date', 'judge', 'status', 'hearing_room')
    list_filter = ('status', 'hearing_date')
    search_fields = ('case__case_number',)
    readonly_fields = ('created_at', 'updated_at')

@admin.register(Document)
class DocumentAdmin(admin.ModelAdmin):
    list_display = ('title', 'case', 'document_type', 'uploaded_by', 'uploaded_at')
    list_filter = ('document_type', 'uploaded_at')
    search_fields = ('title', 'case__case_number')
    readonly_fields = ('uploaded_at',)

@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    list_display = ('title', 'user', 'notification_type', 'is_read', 'created_at')
    list_filter = ('notification_type', 'is_read', 'created_at')
    search_fields = ('title', 'user__username')
    readonly_fields = ('created_at',)
