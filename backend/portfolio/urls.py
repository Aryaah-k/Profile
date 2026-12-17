from django.urls import path
from .views import (
    EducationListView,
    HealthView,
    ProfileView,
    ProjectDetailView,
    ProjectListView,
    SkillListView,
)

urlpatterns = [
    path("health/", HealthView.as_view(), name="health"),
    path("profile/", ProfileView.as_view(), name="profile"),
    path("projects/", ProjectListView.as_view(), name="project-list"),
    path("projects/<slug:slug>/", ProjectDetailView.as_view(), name="project-detail"),
    path("skills/", SkillListView.as_view(), name="skill-list"),
    path("education/", EducationListView.as_view(), name="education-list"),
]
