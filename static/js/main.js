/**
 * Melba Agustin — Editorial Personal Portfolio
 * Vanilla JavaScript Interactions:
 *   1. Fast editorial preloader reveal
 *   2. Floating navbar scroll state, sliding pink indicator & mobile drawer
 *   3. Scroll-triggered fade-in animations & subtle desktop parallax
 *   4. Interactive Hero Chess Opening cycler
 *   5. Interactive 5x5 Chessboard Strategy Visualizer (Focus, Strategy, Patience)
 *   6. Portfolio Overview specimen switcher & one-click phone number copy
 *   7. Progressive AJAX + CSRF contact form validation & submission
 */

(() => {
    "use strict";

    /* ----------------------------------------------------------------------
       1. Refined Editorial Loader Dismissal
       ---------------------------------------------------------------------- */
    const loader = document.getElementById("editorialLoader");
    const hideLoader = () => {
        if (loader && !loader.classList.contains("is-hidden")) {
            loader.classList.add("is-hidden");
        }
    };

    if (document.readyState === "complete") {
        setTimeout(hideLoader, 240);
    } else {
        window.addEventListener("load", () => setTimeout(hideLoader, 280), { once: true });
        setTimeout(hideLoader, 1100); // Failsafe so loader never blocks content
    }

    /* ----------------------------------------------------------------------
       2. Floating Navigation, Active Section Indicator & Mobile Menu
       ---------------------------------------------------------------------- */
    const header = document.getElementById("siteHeader");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const mobileNavLinks = Array.from(document.querySelectorAll(".mobile-nav-link"));
    const navIndicator = document.getElementById("navIndicator");
    const navToggle = document.getElementById("navToggle");
    const mobileMenu = document.getElementById("mobileMenu");

    const moveNavIndicator = (activeLink) => {
        if (!navIndicator || !activeLink || window.innerWidth <= 860) {
            return;
        }
        const parentRect = activeLink.closest(".nav-links").getBoundingClientRect();
        const linkRect = activeLink.getBoundingClientRect();
        navIndicator.style.width = `${linkRect.width}px`;
        navIndicator.style.transform = `translateX(${linkRect.left - parentRect.left}px)`;
        navIndicator.style.opacity = "1";
    };

    const setActiveSection = (sectionId) => {
        navLinks.forEach((link) => {
            const isMatch = link.dataset.section === sectionId;
            link.classList.toggle("is-active", isMatch);
            if (isMatch) {
                moveNavIndicator(link);
            }
        });
        mobileNavLinks.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.section === sectionId);
        });
    };

    // Initialize indicator position once fonts/layout settle
    const initIndicator = () => {
        const currentActive = document.querySelector(".nav-link.is-active") || navLinks[0];
        if (currentActive) {
            moveNavIndicator(currentActive);
        }
    };
    window.addEventListener("resize", initIndicator);
    setTimeout(initIndicator, 120);

    // Mobile drawer toggle
    const closeMobileMenu = () => {
        if (!navToggle || !mobileMenu) return;
        navToggle.setAttribute("aria-expanded", "false");
        mobileMenu.classList.remove("is-open");
        mobileMenu.setAttribute("aria-hidden", "true");
    };

    if (navToggle && mobileMenu) {
        navToggle.addEventListener("click", () => {
            const expanded = navToggle.getAttribute("aria-expanded") === "true";
            navToggle.setAttribute("aria-expanded", String(!expanded));
            mobileMenu.classList.toggle("is-open", !expanded);
            mobileMenu.setAttribute("aria-hidden", String(expanded));
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMobileMenu();
            }
        });

        document.addEventListener("click", (event) => {
            if (
                mobileMenu.classList.contains("is-open") &&
                !mobileMenu.contains(event.target) &&
                !navToggle.contains(event.target)
            ) {
                closeMobileMenu();
            }
        });
    }

    // Smooth anchor navigation with mobile drawer auto-close
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (event) => {
            const targetId = anchor.getAttribute("href");
            if (!targetId || targetId === "#") return;
            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;

            event.preventDefault();
            closeMobileMenu();
            targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
            history.replaceState(null, "", targetId);
        });
    });

    // Observe main sections to update active navigation state
    const trackedSections = Array.from(document.querySelectorAll(".section-anchor"));
    if ("IntersectionObserver" in window && trackedSections.length) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                rootMargin: "-32% 0px -52% 0px",
                threshold: 0,
            }
        );
        trackedSections.forEach((sec) => sectionObserver.observe(sec));
    }

    /* ----------------------------------------------------------------------
       3. Scroll-Triggered Reveal Effects & Subtle Parallax
       ---------------------------------------------------------------------- */
    const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
    if ("IntersectionObserver" in window && revealItems.length) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );
        revealItems.forEach((el) => revealObserver.observe(el));
    } else {
        revealItems.forEach((el) => el.classList.add("is-visible"));
    }

    const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticking = false;

    const handleScroll = () => {
        const scrollY = window.scrollY;
        if (header) {
            header.classList.toggle("is-scrolled", scrollY > 24);
        }

        if (!prefersReducedMotion && window.innerWidth > 900) {
            parallaxEls.forEach((el) => {
                const speed = parseFloat(el.dataset.parallax || "0");
                const rect = el.parentElement.getBoundingClientRect();
                const offset = (window.innerHeight * 0.5 - rect.top) * speed;
                el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
            });
        }
        ticking = false;
    };

    window.addEventListener(
        "scroll",
        () => {
            if (!ticking) {
                window.requestAnimationFrame(handleScroll);
                ticking = true;
            }
        },
        { passive: true }
    );
    handleScroll();

    /* ----------------------------------------------------------------------
       4. Interactive Hero Chess Opening Emblem
       ---------------------------------------------------------------------- */
    const heroEmblem = document.getElementById("heroChessEmblem");
    const emblemMoveText = document.getElementById("emblemMoveText");
    const openings = [
        "1. d4 d5 2. c4",
        "1. e4 e5 2. Nf3",
        "1. e4 c5 2. Nc3",
        "1. Nf3 d5 2. g3",
    ];
    let openingIndex = 0;

    if (heroEmblem && emblemMoveText) {
        const cycleOpening = () => {
            openingIndex = (openingIndex + 1) % openings.length;
            emblemMoveText.textContent = openings[openingIndex];
        };
        heroEmblem.addEventListener("click", cycleOpening);
        heroEmblem.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                cycleOpening();
            }
        });
    }

    /* ----------------------------------------------------------------------
       5. Interactive 5x5 Chessboard Strategy Visualizer
       ---------------------------------------------------------------------- */
    const boardContainer = document.getElementById("interactiveChessboard");
    const pieceTabs = Array.from(document.querySelectorAll(".piece-tab"));
    const insightPieceName = document.getElementById("insightPieceName");
    const insightNotation = document.getElementById("insightNotation");
    const insightDescription = document.getElementById("insightDescription");

    const files = ["a", "b", "c", "d", "e"];
    const pieceConfig = {
        queen: {
            glyph: "♛",
            code: "Q",
            title: "♛ THE QUEEN — FOCUS",
            description:
                "Sustained, undivided attention across ranks, files, and diagonals—blocking out noise to see what truly matters.",
            pos: { r: 2, c: 2 },
            canMove(r1, c1, r2, c2) {
                if (r1 === r2 && c1 === c2) return false;
                return r1 === r2 || c1 === c2 || Math.abs(r1 - r2) === Math.abs(c1 - c2);
            },
        },
        knight: {
            glyph: "♞",
            code: "N",
            title: "♞ THE KNIGHT — STRATEGY",
            description:
                "Creative, non-linear problem solving—leaping over obstacles to discover unexpected angles and purposeful combinations.",
            pos: { r: 2, c: 2 },
            canMove(r1, c1, r2, c2) {
                const dr = Math.abs(r1 - r2);
                const dc = Math.abs(c1 - c2);
                return (dr === 2 && dc === 1) || (dr === 1 && dc === 2);
            },
        },
        king: {
            glyph: "♚",
            code: "K",
            title: "♚ THE KING — PATIENCE",
            description:
                "Composure and deliberate pacing—advancing one measured step at a time while maintaining balance under pressure.",
            pos: { r: 2, c: 2 },
            canMove(r1, c1, r2, c2) {
                if (r1 === r2 && c1 === c2) return false;
                return Math.abs(r1 - r2) <= 1 && Math.abs(c1 - c2) <= 1;
            },
        },
    };

    let currentPieceKey = "queen";

    const coordLabel = (r, c) => `${files[c]}${5 - r}`;

    const renderChessboard = (previousCoord = null) => {
        if (!boardContainer) return;
        const piece = pieceConfig[currentPieceKey];
        const { r: pr, c: pc } = piece.pos;
        boardContainer.innerHTML = "";

        for (let r = 0; r < 5; r += 1) {
            for (let c = 0; c < 5; c += 1) {
                const cell = document.createElement("button");
                cell.type = "button";
                const isLight = (r + c) % 2 === 0;
                const isPiece = r === pr && c === pc;
                const isValid = piece.canMove(pr, pc, r, c);
                const algebraic = coordLabel(r, c);

                cell.className = `board-cell ${isLight ? "is-light" : "is-dark"}`;
                if (isPiece) cell.classList.add("is-piece");
                if (isValid) cell.classList.add("is-valid");

                cell.setAttribute(
                    "aria-label",
                    isPiece
                        ? `${piece.title} currently on ${algebraic}`
                        : isValid
                        ? `Move ${piece.code} to ${algebraic}`
                        : `Square ${algebraic}`
                );

                if (isPiece) {
                    const glyphSpan = document.createElement("span");
                    glyphSpan.textContent = piece.glyph;
                    glyphSpan.setAttribute("aria-hidden", "true");
                    cell.appendChild(glyphSpan);
                }

                const coordSpan = document.createElement("span");
                coordSpan.className = "cell-coord";
                coordSpan.textContent = algebraic;
                coordSpan.setAttribute("aria-hidden", "true");
                cell.appendChild(coordSpan);

                if (isValid) {
                    cell.addEventListener("click", () => {
                        const fromCoord = coordLabel(piece.pos.r, piece.pos.c);
                        piece.pos = { r, c };
                        renderChessboard(fromCoord);
                    });
                }

                boardContainer.appendChild(cell);
            }
        }

        if (insightPieceName && insightNotation && insightDescription) {
            const currentCoord = coordLabel(pr, pc);
            insightPieceName.textContent = piece.title;
            insightNotation.textContent = previousCoord
                ? `${piece.code}${previousCoord} → ${currentCoord}`
                : `${piece.code}${currentCoord}`;
            insightDescription.textContent = piece.description;
        }
    };

    pieceTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const selected = tab.dataset.piece;
            if (!pieceConfig[selected]) return;
            currentPieceKey = selected;
            pieceTabs.forEach((btn) => {
                const active = btn === tab;
                btn.classList.toggle("is-active", active);
                btn.setAttribute("aria-selected", String(active));
            });
            renderChessboard();
        });
    });

    renderChessboard();

    /* ----------------------------------------------------------------------
       6. Portfolio Overview Specimen Switcher & Copy Phone Number
       ---------------------------------------------------------------------- */
    const previewPills = Array.from(document.querySelectorAll(".preview-pill"));
    const paneComposition = document.getElementById("preview-composition");
    const panePalette = document.getElementById("preview-palette");

    previewPills.forEach((pill) => {
        pill.addEventListener("click", () => {
            const target = pill.dataset.preview;
            previewPills.forEach((p) => p.classList.toggle("is-active", p === pill));
            if (paneComposition && panePalette) {
                const showComp = target === "composition";
                paneComposition.hidden = !showComp;
                panePalette.hidden = showComp;
            }
        });
    });

    document.querySelectorAll(".copy-number-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const value = btn.dataset.copy || "";
            if (!value) return;

            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(value);
                } else {
                    const temp = document.createElement("input");
                    temp.value = value;
                    document.body.appendChild(temp);
                    temp.select();
                    document.execCommand("copy");
                    temp.remove();
                }
                const originalText = btn.textContent.trim();
                btn.textContent = "Copied ✓";
                btn.classList.add("is-copied");
                setTimeout(() => {
                    btn.textContent = originalText || "Copy";
                    btn.classList.remove("is-copied");
                }, 2000);
            } catch (_) {
                btn.textContent = value;
            }
        });
    });

    /* ----------------------------------------------------------------------
       7. Progressive AJAX + CSRF Validated Contact Form
       ---------------------------------------------------------------------- */
    const contactForm = document.getElementById("contactForm");
    const submitBtn = document.getElementById("contactSubmitBtn");
    const feedbackBanner = document.getElementById("formFeedbackBanner");
    const feedbackText = document.getElementById("formFeedbackText");

    if (document.body.dataset.scrollContact === "true") {
        const contactSec = document.getElementById("contact");
        if (contactSec) {
            contactSec.scrollIntoView({ behavior: "smooth" });
        }
    }

    const clearFieldErrors = () => {
        if (!contactForm) return;
        contactForm.querySelectorAll(".form-field-group").forEach((group) => {
            group.classList.remove("has-error");
        });
        contactForm.querySelectorAll(".field-error").forEach((errEl) => {
            errEl.textContent = "";
        });
    };

    const showBanner = (message, type) => {
        if (!feedbackBanner || !feedbackText) return;
        feedbackBanner.hidden = false;
        feedbackBanner.classList.remove("alert-success", "alert-error");
        feedbackBanner.classList.add(type === "success" ? "alert-success" : "alert-error");
        feedbackText.textContent = message;
    };

    if (contactForm && submitBtn) {
        // Clear individual field error on input
        contactForm.querySelectorAll(".editorial-input").forEach((input) => {
            input.addEventListener("input", () => {
                const group = input.closest(".form-field-group");
                if (group) group.classList.remove("has-error");
                const err = document.getElementById(`error-${input.name}`);
                if (err) err.textContent = "";
            });
        });

        contactForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            clearFieldErrors();
            if (feedbackBanner) feedbackBanner.hidden = true;

            const labelEl = submitBtn.querySelector(".btn-submit-label");
            const originalLabel = labelEl ? labelEl.textContent : "Send Message";
            submitBtn.classList.add("is-loading");
            if (labelEl) labelEl.textContent = "Sending...";

            const formData = new FormData(contactForm);
            const csrfToken = formData.get("csrfmiddlewaretoken") || "";

            try {
                const response = await fetch(contactForm.action, {
                    method: "POST",
                    headers: {
                        "X-Requested-With": "XMLHttpRequest",
                        "X-CSRFToken": csrfToken,
                        Accept: "application/json",
                    },
                    body: formData,
                });

                const result = await response.json();

                if (response.ok && result.ok) {
                    contactForm.reset();
                    showBanner(result.message, "success");
                    feedbackBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
                } else {
                    showBanner(
                        result.message || "Please correct the highlighted fields and try again.",
                        "error"
                    );
                    if (result.errors) {
                        Object.entries(result.errors).forEach(([field, messages]) => {
                            const errEl = document.getElementById(`error-${field}`);
                            if (errEl && messages.length) {
                                errEl.textContent = messages[0];
                                const group = errEl.closest(".form-field-group");
                                if (group) group.classList.add("has-error");
                            }
                        });
                    }
                }
            } catch (_) {
                // Fallback to standard server POST if network/fetch fails unexpectedly
                contactForm.submit();
            } finally {
                submitBtn.classList.remove("is-loading");
                if (labelEl) labelEl.textContent = originalLabel;
            }
        });
    }
})();
