from django.contrib import admin
from .models import Message


@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "created_at", "is_read")
    list_filter = ("is_read", "created_at")
    search_fields = ("name", "email", "body")
    readonly_fields = ("name", "email", "body", "created_at")
    list_editable = ("is_read",)
    ordering = ("-created_at",)
