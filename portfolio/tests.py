from django.test import Client, TestCase
from django.urls import reverse
from django.utils.html import strip_tags

from .models import ContactMessage


class PortfolioTests(TestCase):
    def setUp(self):
        self.client = Client()
        self.home_url = reverse("portfolio:home")
        self.submit_url = reverse("portfolio:contact_submit")

    def test_home_page_renders_required_editorial_content(self):
        response = self.client.get(self.home_url)
        self.assertEqual(response.status_code, 200)
        raw_html = response.content.decode("utf-8")
        visible_text = " ".join(strip_tags(raw_html).split())

        # Required personal & editorial sections
        self.assertIn("MELBA AGUSTIN", visible_text.upper())
        self.assertIn("STUDENT | CHESS ENTHUSIAST", visible_text)
        self.assertIn(
            "Passionate about chess, strategic thinking, creativity, and discovering new things.",
            visible_text,
        )
        self.assertIn(
            "Hi, I’m Melba Agustin. I am a student passionate about Chess. My favorite color is pink, and I enjoy strategic thinking and learning new things.",
            visible_text,
        )
        self.assertIn("MY FAVORITE HOBBY", visible_text)
        self.assertIn(
            "Playing chess is my favorite hobby. It helps me improve focus, strategy, and patience.",
            visible_text,
        )
        self.assertIn(
            "Build a responsive and visually engaging portfolio website for Melba Agustin that showcases her love for chess and pink aesthetics.",
            visible_text,
        )
        self.assertIn("09100234906", visible_text)
        self.assertIn("LET’S CONNECT!", visible_text)
        self.assertIn("Explore My Portfolio", visible_text)
        self.assertIn("Get In Touch", visible_text)

    def test_valid_standard_contact_submission_saves_to_sqlite(self):
        payload = {
            "full_name": "Clara Reyes",
            "email": "clara@example.com",
            "subject": "Friendly Chess Match",
            "message": "Hello Melba! Loved your editorial portfolio and chess insights.",
        }
        response = self.client.post(self.submit_url, data=payload)
        self.assertEqual(response.status_code, 302)
        self.assertEqual(ContactMessage.objects.count(), 1)
        msg = ContactMessage.objects.first()
        self.assertEqual(msg.full_name, "Clara Reyes")
        self.assertEqual(msg.email, "clara@example.com")
        self.assertEqual(msg.subject, "Friendly Chess Match")

    def test_valid_ajax_contact_submission_returns_json_201(self):
        payload = {
            "full_name": "Julian Santos",
            "email": "JULIAN@EXAMPLE.COM",
            "subject": "Portfolio Appreciation",
            "message": "Your pink, black, and white aesthetic is genuinely striking!",
        }
        response = self.client.post(
            self.submit_url,
            data=payload,
            HTTP_X_REQUESTED_WITH="XMLHttpRequest",
        )
        self.assertEqual(response.status_code, 201)
        data = response.json()
        self.assertTrue(data["ok"])
        self.assertEqual(ContactMessage.objects.count(), 1)
        self.assertEqual(ContactMessage.objects.first().email, "julian@example.com")

    def test_invalid_contact_submission_rejects_and_returns_field_errors(self):
        payload = {
            "full_name": "A",
            "email": "not-an-email",
            "subject": "Hi",
            "message": "Short",
        }
        response = self.client.post(
            self.submit_url,
            data=payload,
            HTTP_X_REQUESTED_WITH="XMLHttpRequest",
        )
        self.assertEqual(response.status_code, 400)
        data = response.json()
        self.assertFalse(data["ok"])
        self.assertIn("full_name", data["errors"])
        self.assertIn("email", data["errors"])
        self.assertIn("subject", data["errors"])
        self.assertIn("message", data["errors"])
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_csrf_protection_enforced_on_post(self):
        csrf_client = Client(enforce_csrf_checks=True)
        response = csrf_client.post(
            self.submit_url,
            data={
                "full_name": "Test User",
                "email": "test@example.com",
                "subject": "Hello World",
                "message": "Testing CSRF enforcement on contact submit endpoint.",
            },
        )
        self.assertEqual(response.status_code, 403)
