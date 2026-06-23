from django.urls import path   


from .views import (
    AppointmentListCreateView,
    DoctorAppointmentsView,
    UpdateAppointmentStatusView,
    DashboardStatsView,
    MedicalHistoryView  
)

urlpatterns = [

    path(
        '',
        AppointmentListCreateView.as_view()
    ),

    path(
        'doctor/',
        DoctorAppointmentsView.as_view()
    ),

    path(
        'update/<int:pk>/',
        UpdateAppointmentStatusView.as_view()
    ),

    path(
        'stats/',
        DashboardStatsView.as_view()
    ),

    path(
    'history/',
    MedicalHistoryView.as_view()
),

]