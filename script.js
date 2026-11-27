document.addEventListener("DOMContentLoaded", () => {
  const reducedMotionQuery = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );

  // ===== 1. Three-Act Precision DOM-Milestone Background Choreography =====
  function initScrollBackgroundChanger() {
    const root = document.documentElement;
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    const skillsEl = document.getElementById("skills");
    const projectsEl = document.getElementById("projects");
    const contactEl = document.getElementById("contact");
    const footerEl = document.getElementById("footer");

    const ACT_THEMES = {
      act1: {
        id: "act1",
        theme: "light",
        bgColor: "#F8FAFC", // Gallery Off-White (Hero + About)
        textColor: "#0F172A",
        mutedText: "#475569",
        accentItalic: "#1D4ED8",
        cardBg: "#FFFFFF",
        cardBorder: "#E2E8F0",
        borderColor: "rgba(15, 23, 42, 0.12)",
        borderHover: "rgba(15, 23, 42, 0.24)",
        headerBg: "rgba(248, 250, 252, 0.86)",
        accent: "#2563EB",
        btnBg: "#0F172A",
        btnText: "#F8FAFC",
        btnHover: "#1E293B",
        statusDot: "#1D4ED8",
        pillBg: "#F1F5FB",
        pillText: "#1E293B",
        pillBorder: "#CBD8EE",
        pillHoverBorder: "#2563EB",
        subtleSurface: "rgba(15, 23, 42, 0.03)",
        cardShadow: "0 8px 24px rgba(15, 23, 42, 0.045)",
      },
      act2: {
        id: "act2",
        theme: "dark",
        bgColor: "#1E3A8A", // Deep Cobalt Blue (Skills)
        textColor: "#F8FAFC",
        mutedText: "#DBEAFE",
        accentItalic: "#93C5FD",
        cardBg: "rgba(255, 255, 255, 0.1)",
        cardBorder: "rgba(255, 255, 255, 0.22)",
        borderColor: "rgba(248, 250, 252, 0.2)",
        borderHover: "rgba(255, 255, 255, 0.36)",
        headerBg: "rgba(30, 58, 138, 0.88)",
        accent: "#93C5FD",
        btnBg: "#F8FAFC",
        btnText: "#1E3A8A",
        btnHover: "#FFFFFF",
        statusDot: "#BFDBFE",
        pillBg: "rgba(255, 255, 255, 0.14)",
        pillText: "#FFFFFF",
        pillBorder: "rgba(255, 255, 255, 0.24)",
        pillHoverBorder: "#FFFFFF",
        subtleSurface: "rgba(255, 255, 255, 0.08)",
        cardShadow: "0 12px 32px rgba(15, 23, 42, 0.22)",
      },
      act3: {
        id: "act3",
        theme: "dark",
        bgColor: "#0F172A", // Deep Midnight Slate (Projects + Education)
        textColor: "#F8FAFC",
        mutedText: "#94A3B8",
        accentItalic: "#93C5FD",
        cardBg: "#162033",
        cardBorder: "#26334D",
        borderColor: "rgba(248, 250, 252, 0.14)",
        borderHover: "rgba(248, 250, 252, 0.28)",
        headerBg: "rgba(15, 23, 42, 0.88)",
        accent: "#60A5FA",
        btnBg: "#F8FAFC",
        btnText: "#0F172A",
        btnHover: "#FFFFFF",
        statusDot: "#93C5FD",
        pillBg: "rgba(248, 250, 252, 0.08)",
        pillText: "#F8FAFC",
        pillBorder: "rgba(248, 250, 252, 0.16)",
        pillHoverBorder: "#60A5FA",
        subtleSurface: "rgba(248, 250, 252, 0.04)",
        cardShadow: "0 12px 32px rgba(2, 6, 23, 0.35)",
      },
      act4: {
        id: "act4",
        theme: "light",
        bgColor: "#F8FAFC", // Return to Gallery Off-White (Contact)
        textColor: "#0F172A",
        mutedText: "#475569",
        accentItalic: "#1D4ED8",
        cardBg: "#FFFFFF",
        cardBorder: "#E2E8F0",
        borderColor: "rgba(15, 23, 42, 0.12)",
        borderHover: "rgba(15, 23, 42, 0.24)",
        headerBg: "rgba(248, 250, 252, 0.86)",
        accent: "#2563EB",
        btnBg: "#0F172A",
        btnText: "#F8FAFC",
        btnHover: "#1E293B",
        statusDot: "#1D4ED8",
        pillBg: "#F1F5FB",
        pillText: "#1E293B",
        pillBorder: "#CBD8EE",
        pillHoverBorder: "#2563EB",
        subtleSurface: "rgba(15, 23, 42, 0.03)",
        cardShadow: "0 8px 24px rgba(15, 23, 42, 0.045)",
      },
    };

    let boundaries = {
      skillsTop: 0,
      projectsTop: 0,
      contactTop: 0,
      footerTop: 0,
    };

    function computeBoundaries() {
      const getDocTop = (el) =>
        el ? el.getBoundingClientRect().top + window.scrollY : Infinity;

      boundaries = {
        skillsTop: getDocTop(skillsEl),
        projectsTop: getDocTop(projectsEl),
        contactTop: getDocTop(contactEl),
        footerTop: getDocTop(footerEl),
      };
    }

    let activeActId = "";

    function applyAct(actKey) {
      const cfg = ACT_THEMES[actKey] || ACT_THEMES.act1;
      if (activeActId === cfg.id) return;
      activeActId = cfg.id;

      root.setAttribute("data-theme", cfg.theme);
      root.setAttribute("data-act", cfg.id);
      root.style.setProperty("--bg-color", cfg.bgColor);
      root.style.setProperty("--text-color", cfg.textColor);
      root.style.setProperty("--muted-text", cfg.mutedText);
      root.style.setProperty("--accent-italic", cfg.accentItalic);
      root.style.setProperty("--card-bg", cfg.cardBg);
      root.style.setProperty("--card-border", cfg.cardBorder);
      root.style.setProperty("--border-color", cfg.borderColor);
      root.style.setProperty("--border-hover", cfg.borderHover);
      root.style.setProperty("--header-bg", cfg.headerBg);
      root.style.setProperty("--accent", cfg.accent);
      root.style.setProperty("--btn-primary-bg", cfg.btnBg);
      root.style.setProperty("--btn-primary-text", cfg.btnText);
      root.style.setProperty("--btn-primary-hover", cfg.btnHover);
      root.style.setProperty("--status-dot", cfg.statusDot);
      root.style.setProperty("--pill-bg", cfg.pillBg);
      root.style.setProperty("--pill-text", cfg.pillText);
      root.style.setProperty("--pill-border", cfg.pillBorder);
      root.style.setProperty("--pill-hover-border", cfg.pillHoverBorder);
      root.style.setProperty("--subtle-surface", cfg.subtleSurface);
      root.style.setProperty("--card-shadow", cfg.cardShadow);

      if (themeMeta) {
        themeMeta.setAttribute("content", cfg.bgColor);
      }
    }

    function evaluateAct() {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const trigger45 = scrollY + vh * 0.45;

      const cursorTheme =
        trigger45 >= boundaries.footerTop
          ? "dark"
          : trigger45 >= boundaries.contactTop
            ? "light"
            : trigger45 >= boundaries.projectsTop
              ? "slate"
              : trigger45 >= boundaries.skillsTop
                ? "blue"
                : "light";
      if (root.getAttribute("data-cursor-theme") !== cursorTheme) {
        root.setAttribute("data-cursor-theme", cursorTheme);
      }

      if (trigger45 >= boundaries.contactTop) {
        applyAct("act4");
      } else if (trigger45 >= boundaries.projectsTop) {
        applyAct("act3");
      } else if (trigger45 >= boundaries.skillsTop) {
        applyAct("act2");
      } else {
        applyAct("act1");
      }
    }

    let rafPending = false;
    function scheduleEvaluate() {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(() => {
        rafPending = false;
        evaluateAct();
      });
    }

    computeBoundaries();
    evaluateAct();

    window.addEventListener("scroll", scheduleEvaluate, { passive: true });
    window.addEventListener(
      "resize",
      () => {
        computeBoundaries();
        scheduleEvaluate();
      },
      { passive: true },
    );

    const layoutObserver = new ResizeObserver(() => {
      computeBoundaries();
      evaluateAct();
    });
    layoutObserver.observe(document.body);

    reducedMotionQuery.addEventListener("change", () => {
      activeActId = "";
      evaluateAct();
    });

    return { sync: evaluateAct };
  }

  function initCustomCursor() {
    const root = document.documentElement;
    const cursor = document.getElementById("customCursor");
    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");
    if (!cursor || !dot || !ring) return;

    const finePointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );
    let enabled = false;
    let pointerInside = false;
    let pointerX = 0;
    let pointerY = 0;
    let ringX = 0;
    let ringY = 0;
    let ringFrame = null;

    function place(element, x, y) {
      element.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    }

    function animateRing() {
      ringFrame = null;
      if (!enabled || !pointerInside) return;

      const dx = pointerX - ringX;
      const dy = pointerY - ringY;
      ringX += dx * 0.18;
      ringY += dy * 0.18;
      place(ring, ringX, ringY);

      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        ringFrame = window.requestAnimationFrame(animateRing);
      } else {
        ringX = pointerX;
        ringY = pointerY;
        place(ring, ringX, ringY);
      }
    }

    function handlePointerMove(event) {
      if (!enabled) return;

      const entered = !pointerInside;
      pointerInside = true;
      pointerX = event.clientX;
      pointerY = event.clientY;
      cursor.classList.add("is-visible");
      place(dot, pointerX, pointerY);

      const target = event.target instanceof Element ? event.target : null;
      ring.classList.toggle(
        "cursor-hover",
        Boolean(
          target &&
            target.closest("a, button, .project-card, [role='button']"),
        ),
      );

      if (entered) {
        ringX = pointerX;
        ringY = pointerY;
        place(ring, ringX, ringY);
      } else if (ringFrame === null) {
        ringFrame = window.requestAnimationFrame(animateRing);
      }
    }

    function hideCursor() {
      pointerInside = false;
      cursor.classList.remove("is-visible");
      ring.classList.remove("cursor-hover");
      if (ringFrame !== null) {
        window.cancelAnimationFrame(ringFrame);
        ringFrame = null;
      }
    }

    function handlePointerOut(event) {
      if (!event.relatedTarget) hideCursor();
    }

    function updateEnabled() {
      const shouldEnable =
        finePointerQuery.matches && !reducedMotionQuery.matches;
      if (enabled === shouldEnable) return;

      enabled = shouldEnable;
      root.classList.toggle("custom-cursor-enabled", enabled);
      if (enabled) {
        window.addEventListener("pointermove", handlePointerMove, {
          passive: true,
        });
        window.addEventListener("pointerout", handlePointerOut, {
          passive: true,
        });
        document.documentElement.addEventListener(
          "pointerleave",
          hideCursor,
        );
        window.addEventListener("blur", hideCursor);
      } else {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerout", handlePointerOut);
        document.documentElement.removeEventListener(
          "pointerleave",
          hideCursor,
        );
        window.removeEventListener("blur", hideCursor);
        hideCursor();
      }
    }

    finePointerQuery.addEventListener("change", updateEnabled);
    reducedMotionQuery.addEventListener("change", updateEnabled);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) hideCursor();
    });
    updateEnabled();
  }

  function initScrollProgress() {
    const progressBar = document.getElementById("scrollProgress");
    if (!progressBar) return null;

    function sync() {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      progressBar.style.transform = `scaleX(${progress})`;
    }

    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    const resizeObserver = new ResizeObserver(sync);
    resizeObserver.observe(document.body);
    sync();

    return { sync };
  }

  // ===== 2. Weightless Inertial Smooth Scroll (Lenis + rAF Fallback) =====
  function initSmoothScroll(onScrollSync) {
    const root = document.documentElement;
    let lenisInstance = null;
    let lenisRafId = null;

    // Fallback rAF inertial state
    let fallbackRafId = null;
    let anchorRafId = null;
    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let lastTickTime = 0;
    let isProgrammaticScroll = false;

    function getMaxScroll() {
      return Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
    }

    function stopFallbackLoops() {
      if (fallbackRafId !== null) {
        window.cancelAnimationFrame(fallbackRafId);
        fallbackRafId = null;
      }
      if (anchorRafId !== null) {
        window.cancelAnimationFrame(anchorRafId);
        anchorRafId = null;
      }
      root.classList.remove("inertial-scroll-active");
    }

    function destroyLenis() {
      if (lenisRafId !== null) {
        window.cancelAnimationFrame(lenisRafId);
        lenisRafId = null;
      }
      if (lenisInstance) {
        lenisInstance.destroy();
        lenisInstance = null;
      }
      root.classList.remove("lenis", "lenis-smooth");
    }

    function fallbackStep(now) {
      if (reducedMotionQuery.matches) {
        stopFallbackLoops();
        return;
      }

      const dt = lastTickTime ? Math.min(0.05, (now - lastTickTime) / 1000) : 0.016;
      lastTickTime = now;

      const alpha = 1 - Math.exp(-dt * 7.5);
      currentY += (targetY - currentY) * alpha;

      if (Math.abs(targetY - currentY) < 0.4) {
        currentY = targetY;
        fallbackRafId = null;
      } else {
        fallbackRafId = window.requestAnimationFrame(fallbackStep);
      }

      isProgrammaticScroll = true;
      window.scrollTo(0, currentY);
      isProgrammaticScroll = false;

      if (onScrollSync) onScrollSync();
    }

    function handleFallbackWheel(e) {
      if (reducedMotionQuery.matches || lenisInstance) return;
      if (e.ctrlKey || e.metaKey) return;
      if (e.target && e.target.closest("#aiPanel, .ai-messages")) return;

      e.preventDefault();

      if (anchorRafId !== null) {
        window.cancelAnimationFrame(anchorRafId);
        anchorRafId = null;
      }

      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= window.innerHeight;

      if (fallbackRafId === null) {
        currentY = window.scrollY;
        targetY = currentY;
        lastTickTime = performance.now();
      }

      targetY = Math.max(0, Math.min(getMaxScroll(), targetY + delta * 0.95));

      if (fallbackRafId === null) {
        fallbackRafId = window.requestAnimationFrame(fallbackStep);
      }
    }

    function handleNativeScrollSync() {
      if (isProgrammaticScroll || lenisInstance) return;
      if (fallbackRafId === null && anchorRafId === null) {
        currentY = window.scrollY;
        targetY = currentY;
      }
    }

    window.addEventListener("wheel", handleFallbackWheel, { passive: false });
    window.addEventListener("scroll", handleNativeScrollSync, { passive: true });
    window.addEventListener(
      "touchstart",
      () => {
        stopFallbackLoops();
        if (!reducedMotionQuery.matches && !lenisInstance) {
          root.classList.add("inertial-scroll-active");
        }
        currentY = window.scrollY;
        targetY = currentY;
      },
      { passive: true },
    );

    function startSmoothEngine() {
      destroyLenis();
      stopFallbackLoops();

      if (reducedMotionQuery.matches) {
        return;
      }

      if (typeof window.Lenis === "function") {
        lenisInstance = new window.Lenis({
          duration: 1.1,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.4,
          prevent: (node) => Boolean(node.closest("#aiPanel, .ai-messages")),
        });

        lenisInstance.on("scroll", () => {
          if (onScrollSync) onScrollSync();
        });

        function raf(time) {
          if (!lenisInstance) return;
          lenisInstance.raf(time);
          lenisRafId = window.requestAnimationFrame(raf);
        }
        lenisRafId = window.requestAnimationFrame(raf);
      } else {
        root.classList.add("inertial-scroll-active");
      }
    }

    startSmoothEngine();

    reducedMotionQuery.addEventListener("change", () => {
      startSmoothEngine();
    });

    function easeOutExpo(t) {
      return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;

        const targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        e.preventDefault();
        const headerOffset = targetId === "#hero" ? 0 : 72;
        const destinationY = Math.max(
          0,
          targetEl.getBoundingClientRect().top + window.scrollY - headerOffset,
        );

        if (reducedMotionQuery.matches) {
          window.scrollTo({ top: destinationY, behavior: "auto" });
          if (onScrollSync) onScrollSync();
          return;
        }

        if (lenisInstance) {
          lenisInstance.scrollTo(targetEl, {
            offset: -headerOffset,
            duration: 1.1,
          });
          return;
        }

        stopFallbackLoops();
        root.classList.add("inertial-scroll-active");

        const startY = window.scrollY;
        const distance = destinationY - startY;
        if (Math.abs(distance) < 2) return;

        const duration = 1050;
        const startTime = performance.now();

        function animateAnchor(now) {
          if (reducedMotionQuery.matches) {
            stopFallbackLoops();
            return;
          }
          const progress = Math.min(1, (now - startTime) / duration);
          const nextY = startY + distance * easeOutExpo(progress);
          currentY = nextY;
          targetY = nextY;

          isProgrammaticScroll = true;
          window.scrollTo(0, nextY);
          isProgrammaticScroll = false;

          if (onScrollSync) onScrollSync();

          if (progress < 1) {
            anchorRafId = window.requestAnimationFrame(animateAnchor);
          } else {
            anchorRafId = null;
            currentY = destinationY;
            targetY = destinationY;
          }
        }

        anchorRafId = window.requestAnimationFrame(animateAnchor);
      });
    });
  }

  // ===== 3. One-Click Email Copy Action =====
  function initEmailCopy() {
    const copyButtons = document.querySelectorAll(".copy-email-btn");
    if (copyButtons.length === 0) return;

    async function copyText(value) {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        return;
      }
      const temp = document.createElement("textarea");
      temp.value = value;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(temp);
      if (!copied) throw new Error("Clipboard copy was not available.");
    }

    copyButtons.forEach((copyBtn) => {
      let resetTimer = null;
      const labelEl = copyBtn.querySelector(".copy-email-label");
      const statusEl = document.getElementById(copyBtn.dataset.statusId);

      copyBtn.addEventListener("click", async () => {
        const email = copyBtn.getAttribute("data-email") || "";
        if (!email) {
          if (statusEl) statusEl.textContent = "No email address is available.";
          return;
        }

        try {
          await copyText(email);
          copyBtn.classList.add("copied");
          if (labelEl) labelEl.textContent = "Email Copied ✓";
          if (statusEl) statusEl.textContent = `Copied ${email} to clipboard`;
        } catch {
          if (labelEl) labelEl.textContent = "Copy failed";
          if (statusEl) statusEl.textContent = `Copy failed. Email address: ${email}`;
        }

        if (resetTimer) window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          copyBtn.classList.remove("copied");
          if (labelEl) labelEl.textContent = "Copy Email";
          if (statusEl) statusEl.textContent = "";
        }, 2000);
      });
    });
  }

  // ===== 4. Interactive Halftone Wordmark Footer =====
  function initHalftoneFooter() {
    const footerEl = document.getElementById("footer");
    const stageEl = document.getElementById("halftoneStage");
    const canvas = document.getElementById("halftoneCanvas");
    if (!footerEl || !stageEl || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const HALFTONE_FOOTER_CONFIG = {
      wordmark: "J. ROHITH", // Configurable: "J. ROHITH" or "JOSEPH ROHITH"
      fontFamily: '"Syne", "Inter", sans-serif',
      fontWeight: 800,
      letterSpacingEm: -0.03,
      dotSpacingDesktop: 6.5,
      dotSpacingMobile: 8.5,
      baseDotRadius: 2.2,
      interactionRadiusDesktop: 120,
      interactionRadiusMobile: 72,
      springStiffness: 0.08,
      damping: 0.82,
      repulsionStrengthDesktop: 18,
      repulsionStrengthMobile: 3.5,
      maxDisplacementMobile: 4.5,
      inkRgb: { r: 242, g: 240, b: 234 }, // #F2F0EA warm off-white on #171A21
      accentRgb: { r: 96, g: 165, b: 250 }, // #60A5FA subtle cobalt hover tint
    };

    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
    if (!offCtx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = null;
    let isFooterVisible = false;
    let isPointerActive = false;
    let isSmallScreen = window.innerWidth <= 640;
    let pointerResetTimer = null;
    const pointer = { x: -9999, y: -9999 };

    function measureTextWithTracking(targetCtx, text, fontSize) {
      const tracking = fontSize * HALFTONE_FOOTER_CONFIG.letterSpacingEm;
      if ("letterSpacing" in targetCtx) {
        targetCtx.letterSpacing = `${tracking}px`;
        return targetCtx.measureText(text);
      }
      let totalWidth = 0;
      for (let i = 0; i < text.length; i++) {
        totalWidth += targetCtx.measureText(text[i]).width;
        if (i < text.length - 1) totalWidth += tracking;
      }
      return { width: totalWidth, actualBoundingBoxAscent: fontSize * 0.72, actualBoundingBoxDescent: fontSize * 0.05 };
    }

    function drawTextWithTracking(targetCtx, text, centerX, baselineY, fontSize) {
      const tracking = fontSize * HALFTONE_FOOTER_CONFIG.letterSpacingEm;
      if ("letterSpacing" in targetCtx) {
        targetCtx.letterSpacing = `${tracking}px`;
        targetCtx.textAlign = "center";
        targetCtx.textBaseline = "alphabetic";
        targetCtx.fillText(text, centerX, baselineY);
        return;
      }
      const measured = measureTextWithTracking(targetCtx, text, fontSize);
      let cursorX = centerX - measured.width * 0.5;
      targetCtx.textAlign = "left";
      targetCtx.textBaseline = "alphabetic";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        targetCtx.fillText(ch, cursorX, baselineY);
        cursorX += targetCtx.measureText(ch).width + tracking;
      }
    }

    function buildParticles() {
      const rect = stageEl.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      if (width <= 1 || height <= 1) return;

      isSmallScreen = window.innerWidth <= 640;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      offscreen.width = width;
      offscreen.height = height;
      offCtx.clearRect(0, 0, width, height);

      const text = HALFTONE_FOOTER_CONFIG.wordmark;
      const horizontalPadding = Math.max(16, width * 0.03);
      const targetTextWidth = width - horizontalPadding * 2;
      const topHeadroom = Math.max(16, Math.round(height * 0.14));
      const bottomMargin = HALFTONE_FOOTER_CONFIG.baseDotRadius + 1;
      const maxTextHeight = Math.max(40, height - topHeadroom - bottomMargin);

      // Fit font size dynamically to container width and available vertical space
      let fontSize = Math.min(width * 0.24, maxTextHeight * 1.32);
      offCtx.font = `${HALFTONE_FOOTER_CONFIG.fontWeight} ${fontSize}px ${HALFTONE_FOOTER_CONFIG.fontFamily}`;
      let metrics = measureTextWithTracking(offCtx, text, fontSize);

      if (metrics.width > targetTextWidth && metrics.width > 0) {
        fontSize = fontSize * (targetTextWidth / metrics.width);
      }
      offCtx.font = `${HALFTONE_FOOTER_CONFIG.fontWeight} ${fontSize}px ${HALFTONE_FOOTER_CONFIG.fontFamily}`;
      metrics = measureTextWithTracking(offCtx, text, fontSize);

      const ascent = metrics.actualBoundingBoxAscent || fontSize * 0.72;
      if (ascent > maxTextHeight && ascent > 0) {
        fontSize = fontSize * (maxTextHeight / ascent);
        offCtx.font = `${HALFTONE_FOOTER_CONFIG.fontWeight} ${fontSize}px ${HALFTONE_FOOTER_CONFIG.fontFamily}`;
        metrics = measureTextWithTracking(offCtx, text, fontSize);
      }

      const descent = metrics.actualBoundingBoxDescent || 0;
      const baselineY = height - bottomMargin - descent;

      offCtx.fillStyle = "#000000";
      drawTextWithTracking(offCtx, text, width * 0.5, baselineY, fontSize);

      const imageData = offCtx.getImageData(0, 0, width, height).data;
      const dotSpacing = isSmallScreen
        ? HALFTONE_FOOTER_CONFIG.dotSpacingMobile
        : HALFTONE_FOOTER_CONFIG.dotSpacingDesktop;

      const nextParticles = [];
      for (let y = dotSpacing * 0.5; y < height; y += dotSpacing) {
        const py = Math.round(y);
        if (py < 0 || py >= height) continue;

        for (let x = dotSpacing * 0.5; x < width; x += dotSpacing) {
          const px = Math.round(x);
          if (px < 0 || px >= width) continue;

          const alpha = imageData[(py * width + px) * 4 + 3];
          if (alpha > 64) {
            const weight = Math.min(1, alpha / 255);
            nextParticles.push({
              originX: x,
              originY: y,
              x,
              y,
              vx: 0,
              vy: 0,
              radius: HALFTONE_FOOTER_CONFIG.baseDotRadius * (0.7 + 0.3 * weight),
            });
          }
        }
      }

      particles = nextParticles;
      drawFrame(true);
    }

    function drawFrame(forceStatic) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const {
        springStiffness,
        damping,
        inkRgb,
        accentRgb,
      } = HALFTONE_FOOTER_CONFIG;
      const lowMotionPointer = isSmallScreen || coarsePointerQuery.matches;
      const interactionRadius = lowMotionPointer
        ? HALFTONE_FOOTER_CONFIG.interactionRadiusMobile
        : HALFTONE_FOOTER_CONFIG.interactionRadiusDesktop;
      const repulsionStrength = lowMotionPointer
        ? HALFTONE_FOOTER_CONFIG.repulsionStrengthMobile
        : HALFTONE_FOOTER_CONFIG.repulsionStrengthDesktop;
      const radiusSq = interactionRadius * interactionRadius;
      const reduced = reducedMotionQuery.matches || forceStatic;
      let needsAnotherFrame = false;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let tintFactor = 0;

        if (!reduced) {
          if (isPointerActive) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < radiusSq && distSq > 0.0001) {
              const dist = Math.sqrt(distSq);
              const influence = 1 - dist / interactionRadius;
              const push = influence * influence * repulsionStrength;
              p.vx += (dx / dist) * push * 0.35;
              p.vy += (dy / dist) * push * 0.35;
              tintFactor = influence;
            }
          }

          p.vx += (p.originX - p.x) * springStiffness;
          p.vy += (p.originY - p.y) * springStiffness;
          p.vx *= damping;
          p.vy *= damping;
          p.x += p.vx;
          p.y += p.vy;

          if (lowMotionPointer) {
            const maxDisplacement =
              HALFTONE_FOOTER_CONFIG.maxDisplacementMobile;
            const displacementX = p.x - p.originX;
            const displacementY = p.y - p.originY;

            if (Math.abs(displacementX) > maxDisplacement) {
              p.x = p.originX + Math.sign(displacementX) * maxDisplacement;
              p.vx = 0;
            }
            if (Math.abs(displacementY) > maxDisplacement) {
              p.y = p.originY + Math.sign(displacementY) * maxDisplacement;
              p.vy = 0;
            }
          }

          if (
            Math.abs(p.x - p.originX) > 0.04 ||
            Math.abs(p.y - p.originY) > 0.04 ||
            Math.abs(p.vx) > 0.04 ||
            Math.abs(p.vy) > 0.04
          ) {
            needsAnotherFrame = true;
          } else if (!isPointerActive) {
            p.x = p.originX;
            p.y = p.originY;
            p.vx = 0;
            p.vy = 0;
          }
        }

        if (tintFactor > 0.02) {
          const r = Math.round(inkRgb.r + (accentRgb.r - inkRgb.r) * tintFactor);
          const g = Math.round(inkRgb.g + (accentRgb.g - inkRgb.g) * tintFactor);
          const b = Math.round(inkRgb.b + (accentRgb.b - inkRgb.b) * tintFactor);
          ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        } else {
          ctx.fillStyle = "#F2F0EA";
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      return needsAnotherFrame || isPointerActive;
    }

    function loop() {
      rafId = null;
      if (!isFooterVisible || reducedMotionQuery.matches) return;

      const keepRunning = drawFrame(false);
      if (keepRunning) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    function ensureLoop() {
      if (rafId !== null || !isFooterVisible || reducedMotionQuery.matches) {
        return;
      }
      rafId = window.requestAnimationFrame(loop);
    }

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function updatePointerFromEvent(e) {
      if (reducedMotionQuery.matches) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      isPointerActive = true;
      ensureLoop();
    }

    function handlePointerDown(e) {
      updatePointerFromEvent(e);
      if (!coarsePointerQuery.matches) return;

      if (pointerResetTimer !== null) {
        window.clearTimeout(pointerResetTimer);
      }
      pointerResetTimer = window.setTimeout(() => {
        pointerResetTimer = null;
        isPointerActive = false;
        ensureLoop();
      }, 120);
    }

    canvas.addEventListener("pointermove", (e) => {
      if (!coarsePointerQuery.matches) updatePointerFromEvent(e);
    });
    canvas.addEventListener("pointerdown", handlePointerDown, { passive: true });
    canvas.addEventListener("pointerleave", () => {
      isPointerActive = false;
      ensureLoop();
    });
    canvas.addEventListener("pointercancel", () => {
      isPointerActive = false;
      ensureLoop();
    });

    // Recalculate layout and particle anchors on resize
    let resizeRaf = null;
    const resizeObserver = new ResizeObserver(() => {
      if (resizeRaf !== null) window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = null;
        buildParticles();
        if (isFooterVisible && isPointerActive) ensureLoop();
      });
    });
    resizeObserver.observe(stageEl);

    // Pause animation loop whenever the footer is off-screen
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isFooterVisible = entry.isIntersecting;
          if (isFooterVisible) {
            drawFrame(reducedMotionQuery.matches);
            if (isPointerActive) ensureLoop();
          } else {
            stopLoop();
          }
        });
      },
      { threshold: 0 },
    );
    visibilityObserver.observe(footerEl);

    // Respond live to reduced-motion preference changes
    reducedMotionQuery.addEventListener("change", () => {
      if (reducedMotionQuery.matches) {
        stopLoop();
        if (pointerResetTimer !== null) {
          window.clearTimeout(pointerResetTimer);
          pointerResetTimer = null;
        }
        isPointerActive = false;
        for (let i = 0; i < particles.length; i++) {
          particles[i].x = particles[i].originX;
          particles[i].y = particles[i].originY;
          particles[i].vx = 0;
          particles[i].vy = 0;
        }
        drawFrame(true);
      } else {
        drawFrame(false);
      }
    });

    // Build once fonts are ready so Syne 800 metrics are accurate
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(buildParticles);
    } else {
      buildParticles();
    }
  }

  // ===== 5. Prevent Floating AI Widget Overlap on Footer Content =====
  function initAssistantFooterClearance() {
    const assistantEl = document.getElementById("aiAssistant");
    const stageEl = document.getElementById("halftoneStage");
    const footerGrid = document.querySelector(".footer-grid");
    const contactCard = document.querySelector(".contact-card");
    const badgeEl = document.getElementById("aiBadge");
    const toggleEl = document.getElementById("aiToggle");
    if (!assistantEl || !stageEl || !footerGrid || !badgeEl || !toggleEl) return;

    let ticking = false;

    function updateClearance() {
      ticking = false;
      const assistantTransform = getComputedStyle(assistantEl).transform;
      const translateY =
        assistantTransform === "none"
          ? 0
          : new DOMMatrixReadOnly(assistantTransform).m42;
      const floatingRects = [badgeEl, toggleEl].map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          left: rect.left,
          right: rect.right,
          top: rect.top - translateY,
          bottom: rect.bottom - translateY,
        };
      });
      const footerRects = [
        footerGrid.getBoundingClientRect(),
        stageEl.getBoundingClientRect(),
      ];
      let clearance = 0;

      floatingRects.forEach((floatingRect) => {
        footerRects.forEach((footerRect) => {
          const overlaps =
            floatingRect.left < footerRect.right &&
            floatingRect.right > footerRect.left &&
            floatingRect.top < footerRect.bottom &&
            floatingRect.bottom > footerRect.top;
          if (overlaps) {
            clearance = Math.max(
              clearance,
              floatingRect.bottom - footerRect.top + 12,
            );
          }
        });
      });

      if (clearance > 0) {
        assistantEl.style.setProperty(
          "--ai-footer-clearance",
          `${Math.ceil(clearance)}px`,
        );
        assistantEl.classList.add("over-footer");
      } else {
        assistantEl.style.setProperty("--ai-footer-clearance", "0px");
        assistantEl.classList.remove("over-footer");
      }

      if (contactCard && !assistantEl.classList.contains("open")) {
        const badgeRect = badgeEl.getBoundingClientRect();
        const contactRect = contactCard.getBoundingClientRect();
        const badgeTop = badgeRect.top - translateY - clearance;
        const overlapsContact =
          badgeRect.left < contactRect.right &&
          badgeRect.right > contactRect.left &&
          badgeTop < contactRect.bottom &&
          badgeTop + badgeRect.height > contactRect.top;
        assistantEl.classList.toggle("badge-over-contact", overlapsContact);
      }
    }

    function scheduleClearance() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateClearance);
    }

    window.addEventListener("scroll", scheduleClearance, { passive: true });
    window.addEventListener("resize", scheduleClearance, { passive: true });

    const stageResizeObserver = new ResizeObserver(scheduleClearance);
    stageResizeObserver.observe(stageEl);

    const footerVisibilityObserver = new IntersectionObserver(scheduleClearance);
    footerVisibilityObserver.observe(footerGrid);
    footerVisibilityObserver.observe(stageEl);
    if (contactCard) footerVisibilityObserver.observe(contactCard);

    updateClearance();
    return { sync: updateClearance };
  }

  // ===== 6. Selected Projects Expandable Cards =====
  function initProjectCards() {
    const list = document.getElementById("projectCards");
    if (!list) return;

    const cards = Array.from(list.querySelectorAll("[data-project-card]"));
    if (cards.length === 0) return;

    let activeCard = null;

    function setActiveCard(nextCard) {
      activeCard = nextCard;

      cards.forEach((card, index) => {
        const isActive = card === activeCard;
        const front = card.querySelector(".project-face-front");
        const details = card.querySelector(".project-face-back");
        const title = front
          ? front.querySelector(".project-title")?.textContent.trim() || ""
          : "";
        const expandButton = front?.querySelector(".project-flip-button");
        const collapseButton = details?.querySelector(".project-flip-button");

        card.classList.toggle("is-active", isActive);

        if (details) {
          details.id = `project-details-${index + 1}`;
          details.setAttribute("role", "region");
          details.setAttribute("aria-label", `${title} details`);
          details.setAttribute("aria-hidden", String(!isActive));
          details.inert = !isActive;
        }

        if (expandButton) {
          expandButton.textContent = isActive ? "Close details" : "Expand details";
          expandButton.setAttribute("aria-expanded", String(isActive));
          expandButton.setAttribute("aria-controls", `project-details-${index + 1}`);
          expandButton.setAttribute(
            "aria-label",
            `${isActive ? "Collapse" : "Expand"} details for ${title}`,
          );
        }

        if (collapseButton) {
          collapseButton.textContent = "Collapse details";
          collapseButton.setAttribute("aria-label", `Collapse details for ${title}`);
        }
      });
    }

    cards.forEach((card) => {
      const expandButton = card.querySelector(
        ".project-face-front .project-flip-button",
      );
      const collapseButton = card.querySelector(
        ".project-face-back .project-flip-button",
      );

      if (expandButton) {
        expandButton.addEventListener("click", () => {
          setActiveCard(activeCard === card ? null : card);
        });
      }

      if (collapseButton) {
        collapseButton.addEventListener("click", () => {
          setActiveCard(null);
          if (expandButton) expandButton.focus();
        });
      }

      card.addEventListener("click", (event) => {
        if (event.target.closest("a, button")) return;
        setActiveCard(activeCard === card ? null : card);
      });

      card.querySelectorAll("a.project-link").forEach((link) => {
        link.addEventListener("click", (event) => event.stopPropagation());
      });
    });

    setActiveCard(cards.find((card) => card.classList.contains("is-active")) || cards[0]);
  }

  initProjectCards();

  const actController = initScrollBackgroundChanger();
  const scrollProgressController = initScrollProgress();
  initCustomCursor();
  initHalftoneFooter();
  const clearanceController = initAssistantFooterClearance();
  initEmailCopy();
  initSmoothScroll(() => {
    if (actController && actController.sync) actController.sync();
    if (scrollProgressController && scrollProgressController.sync) {
      scrollProgressController.sync();
    }
    if (clearanceController && clearanceController.sync) {
      clearanceController.sync();
    }
  });

  // Scroll Reveal Observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -40px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, observerOptions);

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    const mobileNavQuery = window.matchMedia("(max-width: 768px)");

    function setMenuExpanded(expanded) {
      navToggle.setAttribute("aria-expanded", String(expanded));
      navToggle.textContent = expanded ? "✕" : "☰";
      navLinks.classList.toggle("nav-active", expanded);
      navLinks.inert = mobileNavQuery.matches && !expanded;

      if (mobileNavQuery.matches) {
        navLinks.setAttribute("aria-hidden", String(!expanded));
      } else {
        navLinks.removeAttribute("aria-hidden");
      }
    }

    setMenuExpanded(false);
    mobileNavQuery.addEventListener("change", () => setMenuExpanded(false));

    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      setMenuExpanded(!expanded);
    });

    // Close mobile menu on clicking an internal link
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        setMenuExpanded(false);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        navToggle.getAttribute("aria-expanded") === "true"
      ) {
        setMenuExpanded(false);
        navToggle.focus();
      }
    });
  }

  // ===== Rohith's AI Assistant =====
  const aiWidget = document.getElementById("aiAssistant");
  const aiToggleBtn = document.getElementById("aiToggle");
  const aiBadge = document.getElementById("aiBadge");
  const aiPanel = document.getElementById("aiPanel");
  const aiCloseBtn = document.getElementById("aiClose");
  const aiForm = document.getElementById("aiForm");
  const aiInput = document.getElementById("aiInput");
  const aiMessages = document.getElementById("aiMessages");
  const aiSuggestions = document.getElementById("aiSuggestions");

  if (aiWidget && aiToggleBtn && aiPanel && aiCloseBtn && aiForm && aiInput && aiMessages) {
    // Portfolio Knowledge Base
    const knowledge = {
      name: "Joseph Rohith",
      role: "Aspiring Full-Stack Developer",
      tagline: "I build web applications and learn by turning ideas into working projects.",
      location: "Tirupati, India",
      education: {
        degree: "B.Tech - Computer Science & Engineering",
        institution: "SVCE Tirupati (Sri Venkateswara College of Engineering)",
        duration: "2024-2028",
        year: "3rd year"
      },
      skills: {
        frontend: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "React"],
        backend: ["Node.js", "Express", "MongoDB", "REST APIs", "SQL / MySQL"],
        programming: ["Java", "C", "Python"],
        tools: ["Git", "GitHub", "Figma", "Linux"]
      },
      currently: {
        building: "Full-stack apps (Node.js, Express, MongoDB)",
        architecting: "Modular REST APIs & session auth",
        practicing: "Data Structures & Algorithms in Java",
        targeting: "Software Engineering Internships"
      },
      projects: [
        {
          name: "Course Explorer",
          category: "Web App",
          description: "A structured platform for browsing and navigating educational course content with fluid UI filtering and responsive design.",
          tech: "HTML, CSS, JavaScript",
          link: "https://github.com/Rohith676-svg/course_explorer"
        },
        {
          name: "Gesture Driven Spatial",
          category: "Spatial Interface",
          description: "An experimental navigation interface driven by gesture inputs and spatial movement controls for interactive experiences.",
          tech: "HTML, CSS, JavaScript",
          link: "https://github.com/Rohith676-svg/gesture_driven_spatial"
        },
        {
          name: "Notes App",
          category: "Utility Tool",
          description: "A clean note-taking application emphasizing quick entry, minimal distraction, and responsive state handling.",
          tech: "HTML, CSS, JavaScript",
          link: "https://github.com/Rohith676-svg/Notes-app"
        },
        {
          name: "ASCII On Your Own",
          category: "Creative Canvas",
          description: "A creative computing generator converting custom inputs into algorithmic ASCII graphics directly in the browser.",
          tech: "HTML, CSS, JavaScript",
          link: "https://github.com/Rohith676-svg/ASCII_onyourown"
        },
        {
          name: "Landing Pages",
          category: "Web Development",
          description: "A collection of modern, pixel-perfect, and fully responsive website landing pages built with HTML, CSS, and Tailwind CSS.",
          tech: "HTML, CSS, Tailwind CSS",
          link: "https://github.com/Rohith676-svg"
        },
        {
          name: "R&J: Classic Wears",
          aliases: ["R&J", "Classic Wears"],
          category: "Full-Stack E-Commerce",
          description: "Modular classic-wears e-commerce web application featuring a two-view editorial storefront, custom sign-up/sign-in authentication with HttpOnly session cookies, and streamlined WhatsApp order confirmation redirection.",
          tech: "Node.js, Express, MongoDB, JavaScript, CSS3",
          link: "https://github.com/Rohith676-svg"
        },
        {
          name: "DIGSYNC",
          category: "Municipal Coordination",
          description: "B2G municipal road-excavation coordination platform designed to prevent redundant street digging by synchronizing utility schedules, approvals, and civic infrastructure timelines across departments.",
          tech: "Product Architecture, UI/UX, Full-Stack Concept",
          link: "https://github.com/Rohith676-svg"
        }
      ],
      social: {
        github: "https://github.com/Rohith676-svg",
        linkedin: "https://www.linkedin.com/in/rohith-joseph6",
        email: "jrohith210@gmail.com"
      }
    };

    // Intent matching engine
    function getResponse(query) {
      const q = query.toLowerCase().trim();

      // Greeting
      if (/^(hi|hello|hey|howdy|yo|sup|greetings|good\s*(morning|afternoon|evening))/.test(q)) {
        return `Hey there! 👋 I'm Rohith's Assistant. I can tell you about Joseph Rohith's <strong>skills</strong>, <strong>projects</strong>, <strong>education</strong>, or <strong>contact info</strong>. What would you like to know?`;
      }

      const projectMatch = knowledge.projects.find((project) => {
        const names = [project.name].concat(project.aliases || []);
        return names.some((name) => {
          const normalized = name.toLowerCase();
          return (
            q.includes(normalized) ||
            q.includes(normalized.replace(/\s+/g, ""))
          );
        });
      });
      const asksAboutProjects =
        Boolean(projectMatch) || /\bprojects?\b|portfolio/.test(q);

      // Who is / about
      if (
        /who\s*(is|are|'s)|about\s*(him|rohith|joseph)|tell\s*me\s*about|introduce|background/.test(q) &&
        !asksAboutProjects
      ) {
        return `<strong>${knowledge.name}</strong> is a ${knowledge.education.year} Computer Science Engineering student based in ${knowledge.location}. ${knowledge.tagline}<p>He's building <strong>${knowledge.currently.building}</strong> and architecting <strong>${knowledge.currently.architecting}</strong>. His approach is to learn by building real projects and solving practical problems.</p>`;
      }

      // Skills
      if (/skill|tech|stack|technolog|what\s*(can|does)\s*he\s*(do|know|use)|proficien|language|framework/.test(q)) {
        const fe = knowledge.skills.frontend.join(", ");
        const be = knowledge.skills.backend.join(", ");
        const prog = knowledge.skills.programming.join(", ");
        const tools = knowledge.skills.tools.join(", ");
        return `Here are Rohith's skills:<p>🎨 <strong>Frontend:</strong> ${fe}</p><p>⚙️ <strong>Backend:</strong> ${be}</p><p>💻 <strong>Programming:</strong> ${prog}</p><p>🛠️ <strong>Tools:</strong> ${tools}</p><p>He's deepening backend architecture with <strong>Express and MongoDB</strong>, authentication security, and algorithmic problem solving in Java.</p>`;
      }

      // Projects (general)
      if (
        /project|work|portfolio|built|build|creat|made|repositor|repo/.test(q) &&
        !projectMatch
      ) {
        const list = knowledge.projects
          .map(
            (project, index) =>
              `<strong>${index + 1}. ${project.name}</strong> (${project.category}): ${project.description}`,
          )
          .join("<p>");
        return `Rohith has built <strong>${knowledge.projects.length} notable projects</strong>:<p>${list}</p><p>His current stack includes React, Express, and MongoDB. You can ask me about any project for more details.</p>`;
      }

      if (projectMatch) {
        return `<strong>${projectMatch.name}</strong>: <em>${projectMatch.category}</em><p>${projectMatch.description}</p><p>🔧 <strong>Tech:</strong> ${projectMatch.tech}</p><p>🔗 <a href="${projectMatch.link}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a></p>`;
      }

      // Course explorer
      if (/course/.test(q)) {
        const p = knowledge.projects[0];
        return `<strong>${p.name}</strong>: <em>${p.category}</em><p>${p.description}</p><p>🔗 <a href="${p.link}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a></p>`;
      }

      // Gesture / spatial
      if (/gesture|spatial/.test(q)) {
        const p = knowledge.projects[1];
        return `<strong>${p.name}</strong>: <em>${p.category}</em><p>${p.description}</p><p>🔗 <a href="${p.link}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a></p>`;
      }

      // Notes
      if (/note/.test(q)) {
        const p = knowledge.projects[2];
        return `<strong>${p.name}</strong>: <em>${p.category}</em><p>${p.description}</p><p>🔗 <a href="${p.link}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a></p>`;
      }

      // ASCII
      if (/ascii/.test(q)) {
        const p = knowledge.projects[3];
        return `<strong>${p.name}</strong>: <em>${p.category}</em><p>${p.description}</p><p>🔗 <a href="${p.link}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a></p>`;
      }

      // Landing pages
      if (/landing/.test(q)) {
        const p = knowledge.projects[4];
        return `<strong>${p.name}</strong>: <em>${p.category}</em><p>${p.description}</p><p>🔗 <a href="${p.link}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a></p>`;
      }

      // Education
      if (/educat|college|university|school|degree|study|btech|b\.tech|student|svce|tirupati|academic/.test(q)) {
        return `🎓 <strong>${knowledge.education.degree}</strong><p>🏫 ${knowledge.education.institution}</p><p>📅 ${knowledge.education.duration} (currently in ${knowledge.education.year})</p><p>He is strengthening React, Express, and MongoDB while building projects such as R&amp;J: Classic Wears and DIGSYNC.</p>`;
      }

      // Contact
      if (/contact|reach|connect|email|message|hire|talk|get\s*in\s*touch|linkedin|github|social/.test(q)) {
        return `You can connect with Rohith through:<p>✉️ <a href="mailto:${knowledge.social.email}">${knowledge.social.email}</a></p><p>🔗 <a href="${knowledge.social.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn: rohith-joseph6 ↗</a></p><p>💻 <a href="${knowledge.social.github}" target="_blank" rel="noopener noreferrer">GitHub: Rohith676-svg ↗</a></p><p>He's open to software engineering internships and collaborations. His current stack includes React, Express, and MongoDB, and his projects include R&amp;J: Classic Wears and DIGSYNC.</p>`;
      }

      // Location
      if (/where|location|city|based|from|live/.test(q)) {
        return `Rohith is based in <strong>${knowledge.location}</strong>. He's studying at ${knowledge.education.institution}.`;
      }

      // What is he doing / currently
      if (/currently|doing|working\s*on|focus|right\s*now|nowadays/.test(q)) {
        return `Here's what Rohith is focused on right now:<p>🔨 <strong>Building:</strong> ${knowledge.currently.building}</p><p>🧩 <strong>Architecting:</strong> ${knowledge.currently.architecting}</p><p>📚 <strong>Practicing:</strong> ${knowledge.currently.practicing}</p><p>🎯 <strong>Targeting:</strong> ${knowledge.currently.targeting}</p>`;
      }

      // Experience / fullstack
      if (/experience|fullstack|full-stack|full\s*stack|career|journey|background/.test(q)) {
        return `Rohith's development journey began with <strong>frontend web development</strong>, where he discovered a passion for building clean, intuitive user interfaces.<p>He's now building backend applications with <strong>Node.js, Express, and MongoDB</strong> to grow into a well-rounded <strong>full-stack developer</strong>.</p><p>His approach: learn by <strong>building projects</strong> and solving practical problems.</p>`;
      }

      // Thank you
      if (/thank|thanks|thx|cheers|appreciate/.test(q)) {
        return `You're welcome! 😊 Feel free to ask me anything else about Rohith's portfolio.`;
      }

      // Bye
      if (/bye|goodbye|see\s*you|later|cya/.test(q)) {
        return `Goodbye! 👋 Feel free to come back anytime. You can also connect with Rohith on <a href="${knowledge.social.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>!`;
      }

      // Fallback
      return `I'm not sure about that one! 🤔 I can help you with:<p>• <strong>Skills:</strong> technologies Rohith knows</p><p>• <strong>Projects:</strong> what he has built</p><p>• <strong>Education:</strong> his academic background</p><p>• <strong>Contact:</strong> how to reach him</p><p>Try asking about any of these!</p>`;
    }

    // Utility: add message bubble
    function addMessage(html, sender) {
      const msgDiv = document.createElement("div");
      msgDiv.className = `ai-msg ai-msg-${sender}`;
      const paragraph = document.createElement("p");
      if (sender === "user") paragraph.textContent = html;
      else paragraph.innerHTML = html;
      msgDiv.appendChild(paragraph);
      aiMessages.appendChild(msgDiv);
      aiMessages.scrollTop = aiMessages.scrollHeight;
    }

    // Utility: show typing indicator
    function showTyping() {
      const typingDiv = document.createElement("div");
      typingDiv.className = "ai-typing";
      typingDiv.id = "aiTyping";
      typingDiv.innerHTML = `
        <span class="ai-typing-dot"></span>
        <span class="ai-typing-dot"></span>
        <span class="ai-typing-dot"></span>
      `;
      aiMessages.appendChild(typingDiv);
      aiMessages.scrollTop = aiMessages.scrollHeight;
    }

    function removeTyping() {
      const existing = document.getElementById("aiTyping");
      if (existing) existing.remove();
    }

    // Handle sending a message
    function handleSend(text) {
      const trimmed = text.trim();
      if (!trimmed) return;

      addMessage(trimmed, "user");
      aiInput.value = "";

      // Hide suggestions after first user message
      if (aiSuggestions) aiSuggestions.style.display = "none";

      // Show typing indicator, then respond
      showTyping();
      const delay = 400 + Math.random() * 600;
      setTimeout(() => {
        removeTyping();
        const response = getResponse(trimmed);
        addMessage(response, "bot");
      }, delay);
    }

    // Form submit
    aiForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleSend(aiInput.value);
    });

    // Suggestion chips
    if (aiSuggestions) {
      aiSuggestions.querySelectorAll(".ai-suggestion-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          const question = chip.getAttribute("data-q");
          handleSend(question);
        });
      });
    }

    // Open/close panel
    const openAssistant = () => {
      aiWidget.classList.add("open");
      aiPanel.setAttribute("aria-hidden", "false");
      aiPanel.inert = false;
      setTimeout(() => aiInput.focus(), 350);
    };

    aiToggleBtn.addEventListener("click", openAssistant);

    if (aiBadge) {
      aiBadge.addEventListener("click", openAssistant);
      aiBadge.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openAssistant();
        }
      });
    }

    aiCloseBtn.addEventListener("click", () => {
      aiWidget.classList.remove("open");
      aiPanel.setAttribute("aria-hidden", "true");
      aiPanel.inert = true;
      aiToggleBtn.focus();
      setTimeout(() => {
        if (clearanceController && clearanceController.sync) {
          clearanceController.sync();
        }
      }, 400);
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && aiWidget.classList.contains("open")) {
        aiWidget.classList.remove("open");
        aiPanel.setAttribute("aria-hidden", "true");
        aiPanel.inert = true;
        aiToggleBtn.focus();
        setTimeout(() => {
          if (clearanceController && clearanceController.sync) {
            clearanceController.sync();
          }
        }, 400);
      }
    });
  }
});
