import pytest
from rest_framework.test import APIClient
from contact.models import Message


@pytest.fixture
def api_client():
    return APIClient()


@pytest.mark.django_db
def test_contact_post_valid(api_client):
    payload = {"name": "Jane Doe", "email": "jane@example.com", "body": "Hello, I would like to connect."}
    res = api_client.post("/api/contact/", payload, format="json")
    assert res.status_code == 201
    assert Message.objects.count() == 1
    msg = Message.objects.first()
    assert msg.name == "Jane Doe"
    assert msg.email == "jane@example.com"


@pytest.mark.django_db
def test_contact_rejects_short_name(api_client):
    res = api_client.post("/api/contact/", {"name": "J", "email": "j@e.com", "body": "Hello there!!"}, format="json")
    assert res.status_code == 400
    assert "name" in res.data


@pytest.mark.django_db
def test_contact_rejects_short_body(api_client):
    res = api_client.post("/api/contact/", {"name": "Jane", "email": "jane@example.com", "body": "Hi"}, format="json")
    assert res.status_code == 400
    assert "body" in res.data


@pytest.mark.django_db
def test_contact_rejects_invalid_email(api_client):
    res = api_client.post("/api/contact/", {"name": "Jane", "email": "not-an-email", "body": "Hello there, valid body."}, format="json")
    assert res.status_code == 400
    assert "email" in res.data


@pytest.mark.django_db
def test_contact_rejects_missing_fields(api_client):
    res = api_client.post("/api/contact/", {"name": "Jane"}, format="json")
    assert res.status_code == 400
    assert "email" in res.data
    assert "body" in res.data


@pytest.mark.django_db
def test_contact_get_not_allowed(api_client):
    res = api_client.get("/api/contact/")
    assert res.status_code == 405
