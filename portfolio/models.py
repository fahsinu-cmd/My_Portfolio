from django.db import models
from django.utils.text import slugify


class About(models.Model):
    name = models.CharField(max_length=100)
    title = models.CharField(max_length=150)
    short_bio = models.TextField()
    profile_image = models.ImageField(upload_to='about/', blank=True, null=True)
    email = models.EmailField(blank=True, null=True)
    resume = models.FileField(upload_to='resume/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "About Me"
        verbose_name_plural = "About Me"

    def __str__(self):
        return self.name


class Skill(models.Model):
    name = models.CharField(max_length=100)
    percentage = models.PositiveIntegerField(default=0)
    icon = models.CharField(
        max_length=100,
        blank=True,
        help_text="Optional icon class (e.g., 'fa-brands fa-python')"
    )

    class Meta:
        ordering = ['-percentage']

    def __str__(self):
        return f"{self.name} ({self.percentage}%)"


class Contact(models.Model):
    platform = models.CharField(max_length=50)
    link = models.URLField()

    class Meta:
        verbose_name = "Contact Link"
        verbose_name_plural = "Contact Links"

    def __str__(self):
        return self.platform


class Project(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True)
    short_description = models.TextField(blank=True)
    cover_image = models.ImageField(upload_to='projects/', blank=True, null=True)
    hero_video = models.URLField(blank=True, null=True)
    project_url = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super(Project, self).save(*args, **kwargs)

    def __str__(self):
        return self.title
