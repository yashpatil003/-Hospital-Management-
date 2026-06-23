from django.urls import path
from .views import RegisterView
from .views import test,profile,doctors
urlpatterns = [

    path(
        'test/',
        test
    ),

    path(
        'profile/',
        profile
    ),
    path(
    'doctors/',
    doctors
),
path(
"register/",
RegisterView.as_view()
),

]