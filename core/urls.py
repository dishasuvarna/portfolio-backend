from django.contrib import admin
from django.urls import path
from django.shortcuts import redirect # Add this
from projects_api.views import ProjectList

# Simple function to redirect the home page
def redirect_to_api(request):
    return redirect('api/projects/')

urlpatterns = [
    path('', redirect_to_api), # Now the empty path goes to your API
    path('admin/', admin.site.urls),
    path('api/projects/', ProjectList.as_view()),
]