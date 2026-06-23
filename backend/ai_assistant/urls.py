from django.urls import path

from .views import (
    SymptomCheckerView
)

urlpatterns = [

    path(
        "symptoms/",
        SymptomCheckerView.as_view()
    )

]