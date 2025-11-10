from django.shortcuts import render, get_object_or_404
from .models import Project, About, Skill, Contact

def index(request):
    about = About.objects.first()
    projects = Project.objects.all().order_by('-created_at')
    skills = Skill.objects.all()
    contacts = Contact.objects.all()
    context = {
        'about': about,
        'projects': projects,
        'skills': skills,
        'contacts': contacts,
    }
    return render(request, 'portfolio/index.html', context)


def project_detail(request, slug):
    project = get_object_or_404(Project, slug=slug)
    return render(request, 'portfolio/project_detail.html', {'project': project})
