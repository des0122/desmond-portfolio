(function () {
  "use strict";

  var progress = document.querySelector(".progress span");
  var panels = document.querySelectorAll(".panel");

  function updateProgress() {
    if (!progress) return;
    var doc = document.documentElement;
    var scrollable = doc.scrollHeight - doc.clientHeight;
    var ratio = scrollable > 0 ? doc.scrollTop / scrollable : 0;
    progress.style.transform = "scaleX(" + Math.min(1, Math.max(0, ratio)) + ")";
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  function activate(panel) {
    panels.forEach(function (item) { item.classList.remove("is-active"); });
    panel.classList.add("is-active");
  }

  if (!("IntersectionObserver" in window)) {
    panels[0].classList.add("is-active");
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
          activate(entry.target);
        }
      });
    }, { threshold: [0, 0.55, 1] });

    panels.forEach(function (panel) { observer.observe(panel); });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
