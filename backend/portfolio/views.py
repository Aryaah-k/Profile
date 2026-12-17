from rest_framework import generics
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Profile, Project, Skill, Education
from .serializers import (
    ProfileSerializer,
    ProjectListSerializer,
    ProjectDetailSerializer,
    SkillSerializer,
    EducationSerializer,
)


class ProfileView(APIView):
    def get(self, request):
        profile = Profile.objects.first()
        if not profile:
            return Response({
                "name": "Your Name",
                "headline": "MSc AI & ML Student · Python Full-Stack Developer",
                "bio": "Add your profile from the Django admin to replace this placeholder.",
                "photo": None,
                "email": "you@example.com",
                "location": "",
                "github_url": "",
                "linkedin_url": "",
                "twitter_url": "",
                "website_url": "",
                "resume_url": "",
            })
        return Response(ProfileSerializer(profile, context={"request": request}).data)


class ProjectListView(generics.ListAPIView):
    serializer_class = ProjectListSerializer

    def get_queryset(self):
        qs = Project.objects.all()
        featured = self.request.query_params.get("featured")
        if featured in ("true", "1"):
            qs = qs.filter(featured=True)
        return qs

    def get_serializer_context(self):
        return {"request": self.request}


class ProjectDetailView(generics.RetrieveAPIView):
    serializer_class = ProjectDetailSerializer
    lookup_field = "slug"
    queryset = Project.objects.all()

    def get_serializer_context(self):
        return {"request": self.request}


class SkillListView(generics.ListAPIView):
    serializer_class = SkillSerializer
    queryset = Skill.objects.all()


class EducationListView(generics.ListAPIView):
    serializer_class = EducationSerializer
    queryset = Education.objects.all()


class HealthView(APIView):
    authentication_classes = []
    permission_classes = []

    def get(self, request):
        return Response({"status": "ok"})
