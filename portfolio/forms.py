from django import forms
from .models import ContactMessage


class ContactForm(forms.ModelForm):
    """Validated contact form with server-side sanitization and clear error messages."""

    class Meta:
        model = ContactMessage
        fields = ["full_name", "email", "subject", "message"]
        widgets = {
            "full_name": forms.TextInput(
                attrs={
                    "id": "id_full_name",
                    "class": "editorial-input",
                    "placeholder": "Your full name",
                    "autocomplete": "name",
                    "required": True,
                }
            ),
            "email": forms.EmailInput(
                attrs={
                    "id": "id_email",
                    "class": "editorial-input",
                    "placeholder": "name@example.com",
                    "autocomplete": "email",
                    "required": True,
                }
            ),
            "subject": forms.TextInput(
                attrs={
                    "id": "id_subject",
                    "class": "editorial-input",
                    "placeholder": "What would you like to discuss?",
                    "required": True,
                }
            ),
            "message": forms.Textarea(
                attrs={
                    "id": "id_message",
                    "class": "editorial-input editorial-textarea",
                    "placeholder": "Write your message here...",
                    "rows": 5,
                    "required": True,
                }
            ),
        }
        error_messages = {
            "full_name": {
                "required": "Please enter your full name.",
                "max_length": "Full name cannot exceed 120 characters.",
            },
            "email": {
                "required": "Please enter your email address.",
                "invalid": "Please provide a valid email address.",
            },
            "subject": {
                "required": "Please enter a subject for your message.",
                "max_length": "Subject cannot exceed 200 characters.",
            },
            "message": {
                "required": "Please write a message before sending.",
            },
        }

    def clean_full_name(self) -> str:
        name = (self.cleaned_data.get("full_name") or "").strip()
        if len(name) < 2:
            raise forms.ValidationError("Full name must be at least 2 characters long.")
        return name

    def clean_email(self) -> str:
        email = (self.cleaned_data.get("email") or "").strip().lower()
        if not email:
            raise forms.ValidationError("Please enter your email address.")
        return email

    def clean_subject(self) -> str:
        subject = (self.cleaned_data.get("subject") or "").strip()
        if len(subject) < 3:
            raise forms.ValidationError("Subject must be at least 3 characters long.")
        return subject

    def clean_message(self) -> str:
        msg = (self.cleaned_data.get("message") or "").strip()
        if len(msg) < 10:
            raise forms.ValidationError(
                "Please write a slightly more detailed message (at least 10 characters)."
            )
        return msg
