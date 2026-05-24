from django.urls import path
from django.http import JsonResponse
from .views import ProjectList  # Using '.' means "look inside this current folder"

def test_connection_view(request):
    return JsonResponse({"message": "Hello from Django backend!"})

urlpatterns = [
    path('test/', test_connection_view, name='test-connection'),
    path('projects/', ProjectList.as_view(), name='project-list'),
]