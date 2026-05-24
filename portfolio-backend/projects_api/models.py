from django.db import models

class Project(models.Model):
    title = models.CharField(max_length=150)
    subtitle = models.CharField(max_length=200, blank=True)
    description = models.TextField()
    technologies = models.CharField(max_length=200) # e.g., "React, Django, MySQL"
    github_url = models.URLField(blank=True, null=True)
    live_url = models.URLField(blank=True, null=True)
    order = models.IntegerField(default=0) # Controls layout order
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title