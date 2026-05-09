(function () {
  const revealEls = document.querySelectorAll("[data-reveal], [data-stagger]");
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
  );
  revealEls.forEach((el) => revealObs.observe(el));

  const progressFills = document.querySelectorAll(".progress-fill");
  const barObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          barObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 },
  );
  progressFills.forEach((el) => barObs.observe(el));

  const circleEl = document.querySelector(".circle-fill");
  if (circleEl) {
    const circObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            circObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 },
    );
    circObs.observe(circleEl);
  }

  function animateCount(el) {
    const target = parseFloat(el.dataset.target);
    const duration = 1400;
    const start = performance.now();
    const isInt = Number.isInteger(target);
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const value = target * ease;
      el.textContent = isInt ? Math.floor(value) : value.toFixed(1);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  const countEls = document.querySelectorAll("[data-count]");
  if (countEls.length) {
    const countObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.target = entry.target.textContent;
            animateCount(entry.target);
            countObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );
    countEls.forEach((el) => countObs.observe(el));
  }
})();
