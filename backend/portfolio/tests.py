import pytest
from django.urls import reverse
from rest_framework.test import APIClient
from portfolio.models import Profile, Project, Skill, Education


@pytest.fixture
def api_client():
    return APIClient()


@pytest.fixture
def profile(db):
    return Profile.objects.create(
        name="Test User",
        headline="Developer",
        bio="Bio here",
        email="test@example.com",
        github_url="https://github.com/test",
    )


@pytest.fixture
def project(db):
    return Project.objects.create(
        title="My Project",
        description="A long description",
        short_description="Short",
        tech_tags="Django, React",
        featured=True,
        order=1,
    )


@pytest.mark.django_db
def test_profile_endpoint_returns_placeholder_when_empty(api_client):
    res = api_client.get("/api/profile/")
    assert res.status_code == 200
    assert res.data["name"] == "Your Name"
    assert "headline" in res.data


@pytest.mark.django_db
def test_profile_endpoint_returns_profile(api_client, profile):
    res = api_client.get("/api/profile/")
    assert res.status_code == 200
    assert res.data["name"] == "Test User"
    assert res.data["email"] == "test@example.com"


@pytest.mark.django_db
def test_projects_list(api_client, project):
    res = api_client.get("/api/projects/")
    assert res.status_code == 200
    assert len(res.data) == 1
    assert res.data[0]["slug"] == "my-project"
    assert res.data[0]["tech_list"] == ["Django", "React"]


@pytest.mark.django_db
def test_projects_featured_filter(api_client, project):
    Project.objects.create(title="Other", description="x", tech_tags="X", featured=False)
    res = api_client.get("/api/projects/?featured=true")
    assert res.status_code == 200
    assert len(res.data) == 1
    assert res.data[0]["title"] == "My Project"


@pytest.mark.django_db
def test_project_detail_by_slug(api_client, project):
    res = api_client.get(f"/api/projects/{project.slug}/")
    assert res.status_code == 200
    assert res.data["title"] == "My Project"


@pytest.mark.django_db
def test_project_detail_404(api_client):
    res = api_client.get("/api/projects/nope/")
    assert res.status_code == 404


@pytest.mark.django_db
def test_skills_list(api_client):
    Skill.objects.create(name="Python", category="language", level=90, order=1)
    Skill.objects.create(name="Django", category="framework", level=85, order=2)
    res = api_client.get("/api/skills/")
    assert res.status_code == 200
    assert len(res.data) == 2
    assert res.data[0]["name"] == "Python"


@pytest.mark.django_db
def test_education_list(api_client):
    Education.objects.create(
        title="MSc AI",
        institution="Uni",
        start_date="2024-08-01",
        order=1,
    )
    res = api_client.get("/api/education/")
    assert res.status_code == 200
    assert len(res.data) == 1
    assert res.data[0]["title"] == "MSc AI"


def test_health_endpoint(api_client):
    res = api_client.get("/api/health/")
    assert res.status_code == 200
    assert res.data == {"status": "ok"}
