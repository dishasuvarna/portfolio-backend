from django.contrib import admin
from django.urls import include, path
from django.shortcuts import redirect  # 1. Import the redirect helper

# 2. Create a quick function to bounce visitors to the API
def redirect_to_api(request):
    return redirect('project-list')  # This references the name we gave your app's path

urlpatterns = [
    path('', redirect_to_api),  # 3. Map the empty path here
    path('admin/', admin.site.urls),
    path('api/', include('projects_api.urls')),
]