from django.contrib import messages
from django.http import HttpRequest, HttpResponse, JsonResponse
from django.shortcuts import redirect, render
from django.urls import reverse
from django.views.decorators.http import require_http_methods, require_POST

from .forms import ContactForm


def get_portfolio_context(form: ContactForm | None = None) -> dict:
    """Assemble structured editorial data strictly adhering to Melba Agustin's factual profile."""
    return {
        "owner": {
            "name": "Melba Agustin",
            "headline": "STUDENT | CHESS ENTHUSIAST",
            "focus": "Student",
            "hobby": "Chess",
            "favorite_color": "Pink",
            "contact_number": "09100234906",
            "hero_intro": (
                "Passionate about chess, strategic thinking, creativity, "
                "and discovering new things."
            ),
            "introduction": (
                "Hi, I’m Melba Agustin. I am a student passionate about Chess. "
                "My favorite color is pink, and I enjoy strategic thinking and "
                "learning new things."
            ),
            "hobby_description": (
                "Playing chess is my favorite hobby. It helps me improve focus, "
                "strategy, and patience."
            ),
            "portfolio_overview": (
                "Build a responsive and visually engaging portfolio website for "
                "Melba Agustin that showcases her love for chess and pink aesthetics."
            ),
        },
        "owner_details": [
            {"index": "01", "label": "Name", "value": "Melba Agustin", "coord": "A1"},
            {"index": "02", "label": "Focus", "value": "Student", "coord": "B2"},
            {"index": "03", "label": "Hobby", "value": "Chess", "coord": "C3"},
            {"index": "04", "label": "Favorite Color", "value": "Pink", "coord": "D4"},
            {"index": "05", "label": "Contact Number", "value": "09100234906", "coord": "E5", "is_phone": True},
        ],
        "about_pillars": [
            {
                "numeral": "I",
                "title": "Curiosity as a Student",
                "text": (
                    "Approaching every day with an open, inquisitive mindset—embracing "
                    "fresh ideas, thoughtful study, and the quiet discipline of continuous growth."
                ),
            },
            {
                "numeral": "II",
                "title": "Strategic Perspective",
                "text": (
                    "Looking several moves ahead, weighing possibilities with clarity, "
                    "and turning complex challenges into structured, deliberate decisions."
                ),
            },
            {
                "numeral": "III",
                "title": "Creativity & Ambition",
                "text": (
                    "Pairing analytical precision with expressive pink aesthetics and a "
                    "genuine eagerness to discover new horizons inside and beyond the classroom."
                ),
            },
        ],
        "chess_facets": [
            {
                "piece": "♛",
                "piece_name": "The Queen",
                "pillar": "Focus",
                "notation": "Qd1 → h5",
                "caption": "Sustained, undivided attention across all sixty-four squares—blocking out noise to see what truly matters.",
            },
            {
                "piece": "♞",
                "piece_name": "The Knight",
                "pillar": "Strategy",
                "notation": "Ng1 → f3",
                "caption": "Creative, non-linear problem solving—discovering unexpected angles and planning purposeful combinations.",
            },
            {
                "piece": "♚",
                "piece_name": "The King",
                "pillar": "Patience",
                "notation": "O-O",
                "caption": "Composure under pressure—knowing when to build quietly, consolidate strength, and wait for the decisive moment.",
            },
        ],
        "form": form or ContactForm(),
    }


@require_http_methods(["GET", "POST"])
def home(request: HttpRequest) -> HttpResponse:
    """Render the main editorial portfolio and handle progressive/fallback form submissions."""
    if request.method == "POST":
        return _process_contact_submission(request)

    return render(request, "portfolio/index.html", get_portfolio_context())


@require_POST
def contact_submit(request: HttpRequest) -> HttpResponse:
    """Dedicated POST endpoint for contact form submissions (supports AJAX & standard POST)."""
    return _process_contact_submission(request)


def _process_contact_submission(request: HttpRequest) -> HttpResponse:
    is_ajax = (
        request.headers.get("X-Requested-With") == "XMLHttpRequest"
        or "application/json" in request.headers.get("Accept", "")
    )

    form = ContactForm(request.POST)
    if form.is_valid():
        saved_msg = form.save()
        success_text = (
            f"Thank you, {saved_msg.full_name}. Your message has been received—"
            "Melba looks forward to connecting with you."
        )
        if is_ajax:
            return JsonResponse(
                {
                    "ok": True,
                    "message": success_text,
                    "submitted": {
                        "full_name": saved_msg.full_name,
                        "subject": saved_msg.subject,
                    },
                },
                status=201,
            )
        messages.success(request, success_text)
        return redirect(f"{reverse('portfolio:home')}#contact")

    error_summary = "Please review the highlighted fields below and try again."
    if is_ajax:
        return JsonResponse(
            {
                "ok": False,
                "message": error_summary,
                "errors": {field: list(errs) for field, errs in form.errors.items()},
            },
            status=400,
        )

    messages.error(request, error_summary)
    context = get_portfolio_context(form=form)
    context["scroll_to_contact"] = True
    return render(request, "portfolio/index.html", context, status=400)
