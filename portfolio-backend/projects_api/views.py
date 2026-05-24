from rest_framework.generics import ListAPIView
from .models import Project
from .serializers import ProjectSerializer

class ProjectList(ListAPIView):
    queryset = Project.objects.all().order_by('-created_at')
    serializer_class = ProjectSerializer