// Wait for DOM fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Swiper
  const swiper = new Swiper(".swiper", {
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    effect: "fade",
    loop: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });

  // Sticky navbar on scroll
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (!navbar) return;
    navbar.classList.toggle("sticky", window.scrollY > 0);
  });

  // COUNTERS: use IntersectionObserver to trigger when .data enters viewport
  const nums = document.querySelectorAll(".num");
  let countersStarted = false;

  if ("IntersectionObserver" in window) {
    const dataSection = document.querySelector(".data");
    if (dataSection) {
      const obs = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !countersStarted) {
              startCounters(nums);
              countersStarted = true;
              observer.unobserve(dataSection);
            }
          });
        },
        {
          root: null,
          rootMargin: "0px",
          threshold: 0.3, // trigger when ~30% visible
        }
      );
      obs.observe(dataSection);
    } else {
      // fallback: if .data missing, start immediately
      startCounters(nums);
    }
  } else {
    // older browsers fallback
    startCounters(nums);
  }
});

// Helper: animate multiple counters
function startCounters(nodeList) {
  nodeList.forEach((el) => startCount(el));
}

function startCount(el) {
  if (!el) return;
  const target = parseInt(el.dataset.val, 10);
  if (Number.isNaN(target) || target <= 0) {
    el.textContent = el.dataset.val || "0";
    return;
  }

  // total duration (ms) for the count animation
  const duration = 2000;
  // min interval to avoid extremely fast intervals for big numbers
  const minInterval = 10;
  // compute interval based on target, but never < minInterval
  const rawInterval = Math.floor(duration / target);
  const intervalTime = Math.max(minInterval, rawInterval);

  let current = 0;
  // To keep increments smooth for very large numbers, compute step
  let step = 1;
  if (rawInterval < minInterval) {
    // If interval would be too small, step up the increment
    step = Math.ceil(minInterval / rawInterval);
  }

  const counter = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target;
      clearInterval(counter);
    } else {
      el.textContent = current;
    }
  }, intervalTime);
}
