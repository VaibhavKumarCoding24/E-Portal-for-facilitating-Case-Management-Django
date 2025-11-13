from django.urls import path
from . import views

urlpatterns = [
    # Authentication
    path('', views.login_view, name='login'),
    path('register/', views.register_view, name='register'),
    path('logout/', views.logout_view, name='logout'),
    
    # Dashboard
    path('dashboard/', views.dashboard, name='dashboard'),
    
    # Cases
    path('cases/', views.cases_list, name='cases_list'),
    path('cases/<int:case_id>/', views.case_detail, name='case_detail'),
    path('cases/create/', views.create_case, name='create_case'),
    path('cases/<int:case_id>/edit/', views.edit_case, name='edit_case'),
    
    # Hearings
    path('hearings/', views.hearings_list, name='hearings_list'),
    path('hearings/<int:hearing_id>/', views.hearing_detail, name='hearing_detail'),
    path('cases/<int:case_id>/hearing/create/', views.create_hearing, name='create_hearing'),
    path('hearings/<int:hearing_id>/edit/', views.edit_hearing, name='edit_hearing'),
    
    # Documents
    path('documents/', views.documents_list, name='documents_list'),
    path('cases/<int:case_id>/document/upload/', views.upload_document, name='upload_document'),
    path('documents/<int:doc_id>/download/', views.download_document, name='download_document'),
    
    # Notifications
    path('notifications/', views.notifications, name='notifications'),
    path('notifications/<int:notif_id>/read/', views.mark_notification_read, name='mark_notification_read'),
    
    # Users
    path('users/', views.users_list, name='users_list'),
]
