from adminsortable2.admin import SortableAdminMixin
from django.contrib import admin

from .models import Education, Profile, Project, Skill


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ("name", "headline", "email")


@admin.register(Project)
class ProjectAdmin(SortableAdminMixin, admin.ModelAdmin):
    list_display = ("title", "featured", "order", "updated_at")
    list_filter = ("featured",)
    search_fields = ("title", "description", "tech_tags")
    prepopulated_fields = {"slug": ("title",)}
    ordering = ("order", "-created_at")
    list_editable = ("featured",)


@admin.register(Skill)
class SkillAdmin(SortableAdminMixin, admin.ModelAdmin):
    list_display = ("name", "category", "level", "order")
    list_filter = ("category",)
    search_fields = ("name",)
    list_editable = ("level",)
    ordering = ("order", "name")


@admin.register(Education)
class EducationAdmin(SortableAdminMixin, admin.ModelAdmin):
    list_display = ("title", "institution", "start_date", "end_date", "order")
    search_fields = ("title", "institution")
    ordering = ("order", "-start_date")
