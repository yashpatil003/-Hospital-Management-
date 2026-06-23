from django.urls import path

from .views import (
    DoctorScheduleCreateView
)

urlpatterns = [

    path(
        "",
        DoctorScheduleCreateView.as_view()
    )

]