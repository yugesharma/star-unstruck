from django.urls import path
from api import views

urlpatterns=[
    path("locations/",views.location_list),
    path("login/",views.userLogin),
    path("logout/",views.userLogout),
    path("me/",views.me)
]