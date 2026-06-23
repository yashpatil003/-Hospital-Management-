from django.urls import path

from .views import (
    PrescriptionCreateView,
    PrescriptionListView,
    PrescriptionPDFView
)

urlpatterns = [

    path(
        "create/",
        PrescriptionCreateView.as_view()
    ),

    path(
        "",
        PrescriptionListView.as_view()
    ),

    path(
        "<int:pk>/pdf/",
        PrescriptionPDFView.as_view()
    ),

]