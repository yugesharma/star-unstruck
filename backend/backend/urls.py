
from django.contrib import admin
from django.urls import path,include
from api.views import profile

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/register/',profile),
    path('api/',include("api.urls"))
]
