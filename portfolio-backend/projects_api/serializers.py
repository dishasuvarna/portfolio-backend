from rest_framework import serializers
from .models import Project

class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        # This tells Django to convert all fields (id, title, description, technologies) into JSON
        fields = '__all__'