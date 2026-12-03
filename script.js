document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("nav-toggle");
  const navLinksContainer = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-item");
  const sections = document.querySelectorAll("section[id]");

  let isManualScroll = false;
  let scrollTimeout = null;

  // 1. Mobile Menu Toggle
  if (navToggle) {
    navToggle.addEventListener("click", () => {
      navLinksContainer.classList.toggle("open");
    });
  }

  // 2. Strict single-item active setter
  function setActiveLink(id) {
    navItems.forEach((link) => {
      link.classList.remove("active");
    });

    const activeTarget = document.querySelector(`.nav-item[href="#${id}"]`);
    if (activeTarget) {
      activeTarget.classList.add("active");
    }
  }

  // 3. Click handler: removes focus blur and locks scroll updates
  navItems.forEach((link) => {
    link.addEventListener("click", (e) => {
      link.blur(); // Remove browser anchor focus state

      const targetId = link.getAttribute("href").replace("#", "");
      if (targetId) {
        isManualScroll = true;
        setActiveLink(targetId);

        if (navLinksContainer.classList.contains("open")) {
          navLinksContainer.classList.remove("open");
        }

        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          isManualScroll = false;
        }, 800);
      }
    });
  });

  // 4. Scroll tracking to locate active top section
  function updateActiveOnScroll() {
    if (isManualScroll) return;

    let currentSectionId = "";
    const scrollPosition = window.scrollY + 120; // Navbar offset

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute("id");
      }
    });

    // Default to 'home' at top of page
    if (window.scrollY < 100) {
      currentSectionId = "home";
    }

    if (currentSectionId) {
      setActiveLink(currentSectionId);
    }
  }

  window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
  updateActiveOnScroll();
});