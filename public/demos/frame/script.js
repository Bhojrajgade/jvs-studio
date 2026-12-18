(() => {
  "use strict";

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* --------------------------------
     HELPERS
  -------------------------------- */

  const qs = (selector, parent = document) =>
    parent.querySelector(selector);

  const qsa = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];


  /* --------------------------------
     CURSOR
  -------------------------------- */

  const cursor = qs(".cursor");
  const cursorLabel = qs(".cursor span");

  if (cursor && !reducedMotion && window.matchMedia("(pointer:fine)").matches) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;

    window.addEventListener("mousemove", (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursor.classList.add("is-visible");
    });

    const renderCursor = () => {
      currentX += (mouseX - currentX) * 0.16;
      currentY += (mouseY - currentY) * 0.16;

      cursor.style.transform =
        `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

      requestAnimationFrame(renderCursor);
    };

    renderCursor();

    qsa(".cursor-view").forEach((element) => {
      element.addEventListener("mouseenter", () => {
        cursor.classList.add("is-active");

        if (cursorLabel) {
          cursorLabel.textContent = "VIEW";
        }
      });

      element.addEventListener("mouseleave", () => {
        cursor.classList.remove("is-active");
      });
    });

    qsa("a, .circle-link, .jvs-button").forEach((element) => {
      element.addEventListener("mouseenter", () => {
        cursor.classList.add("is-active");

        if (cursorLabel) {
          cursorLabel.textContent = "OPEN";
        }
      });

      element.addEventListener("mouseleave", () => {
        cursor.classList.remove("is-active");
      });
    });

    document.addEventListener("mouseleave", () => {
      cursor.classList.remove("is-visible");
    });

    document.addEventListener("mouseenter", () => {
      cursor.classList.add("is-visible");
    });
  }


  /* --------------------------------
     REVEAL ANIMATIONS
  -------------------------------- */

  const revealElements = qsa(
    ".intro, .story, .archive-row, .statement-content, .film-strip, .collection, .day-item, .day-image, .featured-story-content, .testimonial, .contact-content, .jvs-cta"
  );

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => {
      element.classList.add("frame-visible");
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("frame-reveal");
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("frame-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  }


  /* --------------------------------
     HERO PARALLAX
  -------------------------------- */

  const heroImage = qs(".hero-image");

  if (heroImage && !reducedMotion) {
    let ticking = false;

    const updateHero = () => {
      const scrollY = window.scrollY;

      if (scrollY < window.innerHeight * 1.2) {
        heroImage.style.transform =
          `scale(1.04) translate3d(0, ${scrollY * 0.08}px, 0)`;
      }

      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(updateHero);
          ticking = true;
        }
      },
      { passive: true }
    );
  }


  /* --------------------------------
     IMAGE MOVEMENT ON STORIES
  -------------------------------- */

  if (!reducedMotion && window.matchMedia("(pointer:fine)").matches) {
    qsa(".story-image").forEach((container) => {
      const image = qs("img", container);

      if (!image) return;

      container.addEventListener("mousemove", (event) => {
        const rect = container.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        image.style.transform =
          `scale(1.045) translate3d(${x * 10}px, ${y * 10}px, 0)`;
      });

      container.addEventListener("mouseleave", () => {
        image.style.transform = "";
      });
    });
  }


  /* --------------------------------
     ARCHIVE IMAGE PREVIEW
  -------------------------------- */

  const archivePreview = qs(".archive-preview");
  const archivePreviewImage = qs(
    ".archive-preview img",
    archivePreview || document
  );

  const archiveRows = qsa(".archive-row");

  if (archivePreview && archivePreviewImage && archiveRows.length) {
    const originalImage = archivePreviewImage.src;

    archiveRows.forEach((row) => {
      const imageUrl = row.dataset.image;

      row.addEventListener("mouseenter", () => {
        archiveRows.forEach((item) => item.classList.remove("active"));
        row.classList.add("active");

        if (!imageUrl || reducedMotion) {
          if (imageUrl) {
            archivePreviewImage.src = imageUrl;
          }
          return;
        }

        archivePreviewImage.style.opacity = "0";

        window.setTimeout(() => {
          archivePreviewImage.src = imageUrl;
          archivePreviewImage.style.opacity = "1";
        }, 180);
      });

      row.addEventListener("mouseleave", () => {
        row.classList.remove("active");
      });
    });

    archivePreviewImage.addEventListener("error", () => {
      archivePreviewImage.src = originalImage;
      archivePreviewImage.style.opacity = "1";
    });
  }


  /* --------------------------------
     FILM STRIP DRAG / WHEEL
  -------------------------------- */

  const filmStrip = qs(".film-strip");
  const filmTrack = qs(".film-track");

  if (filmStrip && filmTrack && !reducedMotion) {
    let isDragging = false;
    let startX = 0;
    let startScroll = 0;

    filmStrip.addEventListener(
      "wheel",
      (event) => {
        if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) {
          return;
        }

        const maxScroll =
          filmTrack.scrollWidth - window.innerWidth;

        if (maxScroll <= 0) return;

        event.preventDefault();

        window.scrollBy({
          top: event.deltaY * 0.55,
          behavior: "auto",
        });
      },
      { passive: false }
    );

    filmTrack.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "touch") return;

      isDragging = true;
      startX = event.clientX;
      startScroll = window.scrollY;

      filmTrack.setPointerCapture(event.pointerId);
      filmTrack.style.cursor = "grabbing";
    });

    filmTrack.addEventListener("pointermove", (event) => {
      if (!isDragging) return;

      const distance = event.clientX - startX;

      window.scrollTo({
        top: startScroll - distance * 1.2,
        behavior: "auto",
      });
    });

    const stopDragging = () => {
      isDragging = false;
      filmTrack.style.cursor = "";
    };

    filmTrack.addEventListener("pointerup", stopDragging);
    filmTrack.addEventListener("pointercancel", stopDragging);
    filmTrack.addEventListener("pointerleave", () => {
      if (isDragging) stopDragging();
    });
  }


  /* --------------------------------
     DAY EXPERIENCE IMAGE SWITCHING
  -------------------------------- */

  const dayImage = qs(".day-image img");
  const dayItems = qsa(".day-item");

  if (dayImage && dayItems.length) {
    const firstImage = dayImage.src;

    dayItems.forEach((item) => {
      const imageUrl = item.dataset.image;

      item.addEventListener("mouseenter", () => {
        dayItems.forEach((entry) => entry.classList.remove("active"));
        item.classList.add("active");

        if (!imageUrl) return;

        if (reducedMotion) {
          dayImage.src = imageUrl;
          return;
        }

        dayImage.style.opacity = "0";

        window.setTimeout(() => {
          dayImage.src = imageUrl;
          dayImage.style.opacity = "1";
        }, 180);
      });

      item.addEventListener("mouseleave", () => {
        item.classList.remove("active");
      });
    });

    dayImage.addEventListener("error", () => {
      dayImage.src = firstImage;
      dayImage.style.opacity = "1";
    });
  }


  /* --------------------------------
     MAGNETIC BUTTONS
  -------------------------------- */

  if (!reducedMotion && window.matchMedia("(pointer:fine)").matches) {
    qsa(".circle-link, .jvs-button, .primary-contact").forEach((button) => {
      button.addEventListener("mousemove", (event) => {
        const rect = button.getBoundingClientRect();

        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        button.style.transform =
          `translate3d(${x * 0.12}px, ${y * 0.12}px, 0)`;
      });

      button.addEventListener("mouseleave", () => {
        button.style.transform = "";
      });
    });
  }


  /* --------------------------------
     SMOOTH ANCHOR LINKS
  -------------------------------- */

  qsa('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = qs(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  });


  /* --------------------------------
     JVS CONTACT ROUTING
  -------------------------------- */

  qsa('a[href="/contact"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      if (window.top && window.top !== window) {
        window.top.location.href = "/contact";
      } else {
        window.location.href = "/contact";
      }
    });
  });


  /* --------------------------------
     IMAGE LAZY LOAD FALLBACK
  -------------------------------- */

  qsa("img").forEach((image) => {
    image.addEventListener("error", () => {
      image.style.opacity = "0";
    });
  });


  /* --------------------------------
     KEYBOARD ACCESSIBILITY
  -------------------------------- */

  qsa(".archive-row, .day-item").forEach((item) => {
    item.setAttribute("tabindex", "0");

    item.addEventListener("focus", () => {
      item.classList.add("active");
    });

    item.addEventListener("blur", () => {
      item.classList.remove("active");
    });
  });

})();