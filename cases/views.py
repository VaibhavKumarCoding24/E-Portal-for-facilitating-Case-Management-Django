from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.contrib import messages
from django.db.models import Q
from django.http import JsonResponse, FileResponse
from django.views.decorators.http import require_POST
import os

from .models import UserProfile, Case, Hearing, Document, Notification
from .forms import UserRegistrationForm, CaseForm, HearingForm, DocumentForm

# Authentication Views
def login_view(request):
    if request.user.is_authenticated:
        return redirect('dashboard')
    
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')
        user = authenticate(request, username=username, password=password)
        
        if user is not None:
            login(request, user)
            return redirect('dashboard')
        else:
            messages.error(request, 'Invalid username or password.')
    
    demo_users = [
        {'username': 'client@test.com', 'password': 'password123', 'role': 'Client'},
        {'username': 'lawyer@test.com', 'password': 'password123', 'role': 'Lawyer'},
        {'username': 'judge@test.com', 'password': 'password123', 'role': 'Judge'},
        {'username': 'staff@test.com', 'password': 'password123', 'role': 'Court Staff'},
        {'username': 'admin@test.com', 'password': 'password123', 'role': 'Admin'},
    ]
    
    return render(request, 'cases/login.html', {'demo_users': demo_users})

def register_view(request):
    if request.user.is_authenticated:
        return redirect('dashboard')
    
    if request.method == 'POST':
        form = UserRegistrationForm(request.POST)
        if form.is_valid():
            user = form.save()
            messages.success(request, 'Registration successful! You can now login.')
            return redirect('login')
    else:
        form = UserRegistrationForm()
    
    return render(request, 'cases/register.html', {'form': form})

@login_required
def logout_view(request):
    logout(request)
    messages.success(request, 'You have been logged out successfully.')
    return redirect('login')

# Dashboard Views
@login_required
def dashboard(request):
    user_profile = UserProfile.objects.get_or_create(user=request.user)[0]
    
    context = {
        'user_profile': user_profile,
        'notifications': Notification.objects.filter(user=request.user).order_by('-created_at')[:5],
        'unread_count': Notification.objects.filter(user=request.user, is_read=False).count(),
    }
    
    if user_profile.role == 'client':
        context['cases'] = Case.objects.filter(plaintiff_client=request.user)
        context['upcoming_hearings'] = Hearing.objects.filter(
            case__plaintiff_client=request.user,
            hearing_date__gte=timezone.now()
        ).order_by('hearing_date')[:5]
    
    elif user_profile.role == 'lawyer':
        context['cases'] = Case.objects.filter(plaintiff_lawyer=request.user)
        context['clients'] = User.objects.filter(
            userprofile__role='client',
            plaintiff_cases__plaintiff_lawyer=request.user
        ).distinct()
    
    elif user_profile.role == 'judge':
        context['cases'] = Case.objects.filter(judge=request.user)
        context['upcoming_hearings'] = Hearing.objects.filter(
            judge=request.user,
            hearing_date__gte=timezone.now()
        ).order_by('hearing_date')[:5]
    
    elif user_profile.role == 'staff':
        context['total_cases'] = Case.objects.count()
        context['total_hearings'] = Hearing.objects.count()
        context['pending_hearings'] = Hearing.objects.filter(status='scheduled').count()
    
    elif user_profile.role == 'admin':
        context['total_users'] = User.objects.count()
        context['total_cases'] = Case.objects.count()
        context['total_hearings'] = Hearing.objects.count()
        context['recent_cases'] = Case.objects.all().order_by('-filing_date')[:10]
    
    return render(request, 'cases/dashboard.html', context)

# Case Management Views
@login_required
def cases_list(request):
    user_profile = UserProfile.objects.get_or_create(user=request.user)[0]
    
    if user_profile.role == 'client':
        cases = Case.objects.filter(plaintiff_client=request.user)
    elif user_profile.role == 'lawyer':
        cases = Case.objects.filter(plaintiff_lawyer=request.user)
    elif user_profile.role == 'judge':
        cases = Case.objects.filter(judge=request.user)
    elif user_profile.role in ['admin', 'staff']:
        cases = Case.objects.all()
    else:
        cases = Case.objects.none()
    
    search = request.GET.get('search', '')
    case_type = request.GET.get('case_type', '')
    status = request.GET.get('status', '')
    
    if search:
        cases = cases.filter(Q(case_number__icontains=search) | Q(case_title__icontains=search))
    if case_type:
        cases = cases.filter(case_type=case_type)
    if status:
        cases = cases.filter(status=status)
    
    return render(request, 'cases/cases_list.html', {
        'cases': cases,
        'search': search,
        'case_type': case_type,
        'status': status,
    })

@login_required
def case_detail(request, case_id):
    case = get_object_or_404(Case, id=case_id)
    user_profile = UserProfile.objects.get_or_create(user=request.user)[0]
    
    # Check access permissions
    if user_profile.role == 'client' and case.plaintiff_client != request.user:
        messages.error(request, 'You do not have permission to view this case.')
        return redirect('cases_list')
    
    documents = case.documents.all()
    hearings = case.hearings.all()
    
    return render(request, 'cases/case_detail.html', {
        'case': case,
        'documents': documents,
        'hearings': hearings,
    })

@login_required
def create_case(request):
    user_profile = UserProfile.objects.get_or_create(user=request.user)[0]
    
    if user_profile.role not in ['admin', 'staff', 'lawyer']:
        messages.error(request, 'You do not have permission to create cases.')
        return redirect('cases_list')
    
    if request.method == 'POST':
        form = CaseForm(request.POST)
        if form.is_valid():
            case = form.save(commit=False)
            case.plaintiff_client = request.user
            case.plaintiff_lawyer = request.user if user_profile.role == 'lawyer' else None
            case.save()
            messages.success(request, 'Case created successfully.')
            return redirect('case_detail', case_id=case.id)
    else:
        form = CaseForm()
    
    return render(request, 'cases/create_case.html', {'form': form})

@login_required
def edit_case(request, case_id):
    case = get_object_or_404(Case, id=case_id)
    user_profile = UserProfile.objects.get_or_create(user=request.user)[0]
    
    if user_profile.role not in ['admin', 'staff'] and case.plaintiff_lawyer != request.user:
        messages.error(request, 'You do not have permission to edit this case.')
        return redirect('cases_list')
    
    if request.method == 'POST':
        form = CaseForm(request.POST, instance=case)
        if form.is_valid():
            form.save()
            messages.success(request, 'Case updated successfully.')
            return redirect('case_detail', case_id=case.id)
    else:
        form = CaseForm(instance=case)
    
    return render(request, 'cases/edit_case.html', {'form': form, 'case': case})

# Hearing Views
@login_required
def hearings_list(request):
    user_profile = UserProfile.objects.get_or_create(user=request.user)[0]
    
    if user_profile.role == 'client':
        hearings = Hearing.objects.filter(case__plaintiff_client=request.user)
    elif user_profile.role == 'lawyer':
        hearings = Hearing.objects.filter(case__plaintiff_lawyer=request.user)
    elif user_profile.role == 'judge':
        hearings = Hearing.objects.filter(judge=request.user)
    elif user_profile.role in ['admin', 'staff']:
        hearings = Hearing.objects.all()
    else:
        hearings = Hearing.objects.none()
    
    status = request.GET.get('status', '')
    if status:
        hearings = hearings.filter(status=status)
    
    return render(request, 'cases/hearings_list.html', {'hearings': hearings, 'status': status})

@login_required
def hearing_detail(request, hearing_id):
    hearing = get_object_or_404(Hearing, id=hearing_id)
    return render(request, 'cases/hearing_detail.html', {'hearing': hearing})

@login_required
def create_hearing(request, case_id):
    case = get_object_or_404(Case, id=case_id)
    user_profile = UserProfile.objects.get_or_create(user=request.user)[0]
    
    if user_profile.role not in ['admin', 'staff', 'judge']:
        messages.error(request, 'You do not have permission to create hearings.')
        return redirect('case_detail', case_id=case.id)
    
    if request.method == 'POST':
        form = HearingForm(request.POST)
        if form.is_valid():
            hearing = form.save(commit=False)
            hearing.case = case
            hearing.judge = request.user if user_profile.role == 'judge' else case.judge
            hearing.save()
            messages.success(request, 'Hearing created successfully.')
            return redirect('hearing_detail', hearing_id=hearing.id)
    else:
        form = HearingForm()
    
    return render(request, 'cases/create_hearing.html', {'form': form, 'case': case})

@login_required
def edit_hearing(request, hearing_id):
    hearing = get_object_or_404(Hearing, id=hearing_id)
    
    if request.method == 'POST':
        form = HearingForm(request.POST, instance=hearing)
        if form.is_valid():
            form.save()
            messages.success(request, 'Hearing updated successfully.')
            return redirect('hearing_detail', hearing_id=hearing.id)
    else:
        form = HearingForm(instance=hearing)
    
    return render(request, 'cases/edit_hearing.html', {'form': form, 'hearing': hearing})

# Document Views
@login_required
def documents_list(request):
    documents = Document.objects.all()
    search = request.GET.get('search', '')
    
    if search:
        documents = documents.filter(Q(title__icontains=search) | Q(case__case_number__icontains=search))
    
    return render(request, 'cases/documents_list.html', {'documents': documents, 'search': search})

@login_required
def upload_document(request, case_id):
    case = get_object_or_404(Case, id=case_id)
    
    if request.method == 'POST':
        form = DocumentForm(request.POST, request.FILES)
        if form.is_valid():
            document = form.save(commit=False)
            document.case = case
            document.uploaded_by = request.user
            document.save()
            messages.success(request, 'Document uploaded successfully.')
            return redirect('case_detail', case_id=case.id)
    else:
        form = DocumentForm()
    
    return render(request, 'cases/upload_document.html', {'form': form, 'case': case})

@login_required
def download_document(request, doc_id):
    document = get_object_or_404(Document, id=doc_id)
    file_path = document.file.path
    
    if os.path.exists(file_path):
        return FileResponse(open(file_path, 'rb'), as_attachment=True, filename=document.file.name)
    else:
        messages.error(request, 'File not found.')
        return redirect('documents_list')

# Notification Views
@login_required
def notifications(request):
    user_notifications = Notification.objects.filter(user=request.user).order_by('-created_at')
    return render(request, 'cases/notifications.html', {'notifications': user_notifications})

@login_required
@require_POST
def mark_notification_read(request, notif_id):
    notification = get_object_or_404(Notification, id=notif_id, user=request.user)
    notification.is_read = True
    notification.save()
    return JsonResponse({'status': 'success'})

# User Management
@login_required
def users_list(request):
    user_profile = UserProfile.objects.get_or_create(user=request.user)[0]
    
    if user_profile.role != 'admin':
        messages.error(request, 'You do not have permission to access this page.')
        return redirect('dashboard')
    
    users = User.objects.all().select_related('userprofile')
    search = request.GET.get('search', '')
    
    if search:
        users = users.filter(Q(username__icontains=search) | Q(first_name__icontains=search) | Q(email__icontains=search))
    
    return render(request, 'cases/users_list.html', {'users': users, 'search': search})

# Import timezone
from django.utils import timezone
