from django.contrib import admin
from django.utils.html import format_html
from .models import Project, About, Skill, Contact


@admin.register(About)
class AboutAdmin(admin.ModelAdmin):
    list_display = ("name", "title", "email", "created_at", "profile_image_preview")
    readonly_fields = ("profile_image_preview",)
    search_fields = ("name", "title", "email")

    def profile_image_preview(self, obj):
        """Show a small preview of the profile image in admin."""
        if obj.profile_image:
            return format_html('<img src="{}" width="80" style="border-radius:8px;">', obj.profile_image.url)
        return "No image"
    profile_image_preview.short_description = "Profile Image"


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ("name", "percentage")
    list_editable = ("percentage",)
    search_fields = ("name",)


@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display = ("platform", "link")
    search_fields = ("platform",)


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "slug", "created_at", "project_image_preview")
    prepopulated_fields = {"slug": ("title",)}
    readonly_fields = ("project_image_preview",)
    search_fields = ("title",)
    list_filter = ("created_at",)

    def project_image_preview(self, obj):
        """Show project image preview inside the admin list and detail view."""
        if obj.cover_image:
            return format_html('<img src="{}" width="100" style="border-radius:8px;">', obj.cover_image.url)
        return "No image"
    project_image_preview.short_description = "Cover Image"
