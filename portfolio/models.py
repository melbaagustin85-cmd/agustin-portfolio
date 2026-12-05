from django.db import models


class ContactMessage(models.Model):
    """Stores visitor inquiries submitted through Melba Agustin's portfolio."""

    full_name = models.CharField("Full Name", max_length=120)
    email = models.EmailField("Email Address", max_length=254)
    subject = models.CharField("Subject", max_length=200)
    message = models.TextField("Message")
    is_read = models.BooleanField("Read Status", default=False)
    created_at = models.DateTimeField("Submitted At", auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Contact Message"
        verbose_name_plural = "Contact Messages"

    def __str__(self) -> str:
        return f"{self.full_name} — {self.subject}"
