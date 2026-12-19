from django.conf import settings
from rest_framework import serializers
from .models import Profile, Project, Skill, Education


class ProfileSerializer(serializers.ModelSerializer):
    photo = serializers.SerializerMethodField()

    class Meta:
        model = Profile
        fields = [
            "name", "headline", "bio", "photo", "email", "location",
            "github_url", "linkedin_url", "twitter_url", "website_url", "resume_url",
        ]

    def get_photo(self, obj):
        if not obj.photo:
            return settings.PROFILE_PHOTO_URL
        request = self.context.get("request")
        url = obj.photo.url
        if request is not None:
            return request.build_absolute_uri(url)
        return url


class ProjectListSerializer(serializers.ModelSerializer):
    tech_list = serializers.ListField(child=serializers.CharField(), read_only=True)
    image = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = [
            "title", "slug", "short_description", "description",
            "tech_tags", "tech_list", "image", "github_url", "demo_url",
            "featured", "order", "created_at",
        ]

    def get_image(self, obj):
        if not obj.image:
            return None
        request = self.context.get("request")
        url = obj.image.url
        return request.build_absolute_uri(url) if request else url


class ProjectDetailSerializer(ProjectListSerializer):
    class Meta(ProjectListSerializer.Meta):
        fields = ProjectListSerializer.Meta.fields + ["updated_at"]


class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = ["id", "name", "category", "level", "order"]


class EducationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Education
        fields = ["id", "title", "institution", "start_date", "end_date", "description", "order"]
