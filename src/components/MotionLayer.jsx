import { useEffect } from "react";

/**
 * Shared motion layer for every page.
 *
 * - draws the scroll progress thread at the top of the viewport
 * - tags sections and cards for the reveal animation as they come into view
 * - counts the impact numbers up from zero when they first appear
 *
 * Everything degrades quietly: if the browser has no IntersectionObserver, or the
 * visitor asked for reduced motion, the content is simply shown as it is.
 */
function MotionLayer() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---------- scroll progress thread ----------
    const thread = document.createElement("div");
    thread.className = "awn-progress-thread";
    thread.setAttribute("aria-hidden", "true");
    document.body.appendChild(thread);

    let frame = 0;
    const paint = () => {
      frame = 0;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0;
      thread.style.transform = `scaleX(${ratio})`;
      // the gradient slides as you descend so the colour shifts down the page
      thread.style.backgroundPosition = `${Math.round(ratio * 100)}% 50%`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    paint();

    // ---------- floating shapes behind everything ----------
    const shapes = document.createElement("div");
    shapes.setAttribute("aria-hidden", "true");
    shapes.innerHTML =
      '<span class="awn-float-shape one"></span><span class="awn-float-shape two"></span>';
    document.body.appendChild(shapes);

    if (reduced || typeof IntersectionObserver === "undefined") {
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        thread.remove();
        shapes.remove();
      };
    }

    // ---------- reveals ----------
    const targets = Array.from(
      document.querySelectorAll(
        "main section, .section-pad, .awn-sculpt-card, .hero .container, .stats-band",
      ),
    );
    targets.forEach((element) => element.classList.add("awn-reveal"));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    targets.forEach((element) => revealObserver.observe(element));

    // ---------- counters ----------
    const counters = Array.from(document.querySelectorAll(".counter[data-target]"));
    const format = (value) => value.toLocaleString("en-US");

    const runCounter = (element) => {
      const target = Number(element.dataset.target);
      if (!Number.isFinite(target) || target <= 0) return;
      const duration = 1400;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = format(Math.round(target * eased));
        if (progress < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 },
    );
    counters.forEach((element) => {
      element.textContent = "0";
      counterObserver.observe(element);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      revealObserver.disconnect();
      counterObserver.disconnect();
      thread.remove();
      shapes.remove();
    };
  }, []);

  return null;
}

export default MotionLayer;
