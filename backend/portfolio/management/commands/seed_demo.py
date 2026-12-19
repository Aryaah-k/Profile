from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import date
from portfolio.models import Profile, Project, Skill, Education


class Command(BaseCommand):
    help = "Seed the database with demo portfolio content"

    def handle(self, *args, **options):
        if Profile.objects.exists():
            self.stdout.write(self.style.WARNING("Profile already exists, skipping profile seed.")) 
        else:
            Profile.objects.create(
                name="Arya K",
                headline="MSc AI & ML Student · Python Full-Stack Developer",
                bio=(
                    "I build intelligent, end-to-end products — from data pipelines and ML models "
                    "to polished web experiences. Currently pursuing an MSc in AI & ML, with a focus "
                    "on practical machine learning and clean, scalable engineering.\n\n"
                    "I enjoy turning messy problems into simple, reliable systems."
                ),
                email="aryakannan043@gmail.com",
                location="India",
                github_url="https://github.com/Aryaah-k",
                linkedin_url="https://www.linkedin.com/in/arya-k-dev",
            )
            self.stdout.write(self.style.SUCCESS("Created profile."))

        skills = [
            ("Python", "language", 95),
            ("TypeScript", "language", 85),
            ("SQL", "language", 85),
            ("Django", "framework", 92),
            ("Next.js", "framework", 88),
            ("React", "framework", 88),
            ("FastAPI", "framework", 80),
            ("PyTorch", "ml", 82),
            ("scikit-learn", "ml", 88),
            ("Pandas / NumPy", "ml", 90),
            ("SQLite", "tool", 85),
            ("Git", "tool", 90),
        ]
        for i, (name, cat, level) in enumerate(skills):
            Skill.objects.get_or_create(
                name=name,
                defaults={"category": cat, "level": level, "order": i},
            )
        self.stdout.write(self.style.SUCCESS(f"Seeded {len(skills)} skills."))

        projects = [
            {
                "title": "Hoospital",
                "short_description": "Online hospital appointment booking platform.",
                "description": "A web app for browsing hospital services and booking appointments online. Built with a clean, patient-friendly flow for scheduling and managing visits.",
                "tech_tags": "Next.js,React,Vercel",
                "github_url": "https://github.com/Aryaah-k/hoospital",
                "demo_url": "https://hoospital.vercel.app/",
                "featured": True,
                "order": 1,
            },
            {
                "title": "VisionClassify",
                "short_description": "Image classifier with a PyTorch backbone and a Django REST API.",
                "description": "An end-to-end image classification system. Trained a ResNet-based model in PyTorch, exposed inference via a Django REST endpoint, and built a Next.js front-end for real-time predictions.",
                "tech_tags": "PyTorch,Django,Next.js,SQLite",
                "github_url": "https://github.com/Aryaah-k/visionclassify",
                "demo_url": "",
                "featured": True,
                "order": 2,
            },
            {
                "title": "SentimentPulse",
                "short_description": "Real-time sentiment analysis dashboard for social feeds.",
                "description": "Streams text data, scores sentiment with a fine-tuned transformer, and visualizes trends on a live dashboard. Built with FastAPI, React, and WebSockets.",
                "tech_tags": "FastAPI,Transformers,React,WebSockets",
                "github_url": "https://github.com/Aryaah-k/sentimentpulse",
                "demo_url": "",
                "featured": True,
                "order": 3,
            },
            {
                "title": "StudyBuddy RAG",
                "short_description": "A retrieval-augmented Q&A app for personal notes.",
                "description": "Indexes markdown notes into a vector store and answers questions using a RAG pipeline. Focused on clean chunking, evaluation, and a minimal chat UI.",
                "tech_tags": "LangChain,Django,Next.js,SQLite",
                "github_url": "https://github.com/Aryaah-k/studybuddy-rag",
                "demo_url": "",
                "featured": True,
                "order": 4,
            },
            {
                "title": "Portfolio CMS",
                "short_description": "This portfolio - a Django + Next.js app.",
                "description": "A production-ready personal portfolio with a Django REST backend, a Next.js front-end, SQLite storage, and a clean admin for content management.",
                "tech_tags": "Django,Next.js,TypeScript,SQLite",
                "github_url": "https://github.com/Aryaah-k/portfolio",
                "demo_url": "",
                "featured": False,
                "order": 5,
            },
        ]
        for p in projects:
            Project.objects.get_or_create(title=p["title"], defaults=p)
        self.stdout.write(self.style.SUCCESS(f"Seeded {len(projects)} projects."))

        Education.objects.get_or_create(
            title="MSc in Artificial Intelligence & Machine Learning",
            institution="Sree Narayana Guru College (Bharathiar University)",
            defaults={
                "start_date": date(2024, 8, 1),
                "end_date": None,
                "description": "Focus on machine learning, deep learning, and applied AI systems.",
                "order": 1,
            },
        )
        Education.objects.get_or_create(
            title="BSc in Computer Science",
            institution="Mount Seena College of Arts and Sciences (University of Calicut)",
            defaults={
                "start_date": date(2020, 8, 1),
                "end_date": date(2023, 6, 1),
                "description": "Foundations in algorithms, data structures, and software engineering.",
                "order": 2,
            },
        )
        self.stdout.write(self.style.SUCCESS("Seeded education."))
        self.stdout.write(self.style.SUCCESS("Done."))
