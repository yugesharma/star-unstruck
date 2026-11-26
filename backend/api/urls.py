from django.urls import path
from api import views

urlpatterns=[
    path("locations/",views.location_list),
]