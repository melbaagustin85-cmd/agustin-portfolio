# Melba Agustin — Editorial Personal Portfolio

A modern, minimalist, and responsive personal portfolio website crafted for **Melba Agustin** (`STUDENT | CHESS ENTHUSIAST`), built with **Python**, **Django 5.0.4**, **SQLite**, **HTML5**, **CSS3**, and **Vanilla JavaScript**.

---

## Visual Identity & Aesthetic Direction

- **Color Palette**:
  - Hot Pink: `#FF4F91`
  - Soft Pink: `#FFD6E5`
  - Pure White: `#FFFFFF`
  - Jet Black: `#171717`
  - Light Gray: `#F5F5F5`
- **Typography**:
  - Headings: *Playfair Display*
  - Body, Navigation & UI: *Poppins*
- **Highlights**:
  - Floating translucent navigation bar with backdrop blur, animated Hot Pink active indicator, and responsive mobile drawer.
  - Asymmetric oversized editorial Hero section with Melba's framed portrait, algebraic chess motif, and interactive opening move emblem.
  - Editorial Introduction statement & split-layout About Me narrative.
  - Interactive **My Favorite Hobby — Chess** showcase featuring monochrome chess photography, custom vector line art, and a live **5×5 Interactive Strategy Board** exploring *Focus (Queen)*, *Strategy (Knight)*, and *Patience (King)*.
  - Owner Information specification dossier with one-click contact number copy (`09100234906`).
  - Portfolio Overview interactive visual system showcase (*Composition* & *Palette / Typography* views).
  - Functional **Contact Form** (`LET’S CONNECT!`) backed by Django server-side validation, CSRF protection, progressive AJAX feedback, and SQLite database persistence.

---

## Project Structure

```text
melba-agustin-portfolio/
├── config/                  # Django 5.0.4 project configuration & root URLs
├── portfolio/               # Portfolio application (models, forms, views, urls, admin, tests)
│   └── migrations/          # SQLite schema migrations
├── static/
│   ├── css/style.css        # Editorial stylesheet, responsive layout & animations
│   ├── js/main.js           # Vanilla JS interactions, chess visualizer & AJAX form handler
│   └── images/              # Portrait & curated chess photography
├── templates/
│   ├── base.html            # Base HTML5 layout
│   ├── components/          # Modular reusable section templates
│   └── portfolio/index.html # Main portfolio page composition
├── manage.py
├── requirements.txt
└── README.md
```

---

## Prerequisites

- **Python 3.10+** (Django 5.0.4 requires Python 3.10 or newer; Python 3.12 recommended)

---

## Installation & Local Setup

1. **Navigate to the project directory**:
   ```bash
   cd /Users/acemarkalbao/.gemini/antigravity/scratch/melba-agustin-portfolio
   ```

2. **Create and activate a virtual environment** *(already created in `.venv`, or create fresh)*:
   ```bash
   python3.12 -m venv .venv
   source .venv/bin/activate
   ```
   *(On Windows: `.venv\Scripts\activate`)*

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Apply SQLite database migrations**:
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

5. **(Optional) Create an admin superuser to inspect submitted messages**:
   ```bash
   python manage.py createsuperuser
   ```

6. **Run the automated test suite**:
   ```bash
   python manage.py test
   ```

7. **Start the local development server**:
   ```bash
   python manage.py runserver
   ```

8. **Open in your browser**:
   - Portfolio Website: `http://127.0.0.1:8000/`
   - Django Admin Panel: `http://127.0.0.1:8000/admin/`
