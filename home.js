
window.history.scrollRestoration = "manual";

let lastScrollTop = 0;
let firstLoad = true;

fetch("navbar.html")
  .then((response) => response.text())
  .then((data) => {
    document.getElementById("navbar-placeholder").innerHTML = data;

    applyLang();

    const navbar = document.getElementById("navbar");
    const toggler = document.querySelector(".navbar-toggler");
    const menu = document.getElementById("mainNavbar");

 requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    navbar.classList.remove("no-transition");
  });
});

    // hide/show navbar
    window.addEventListener("scroll", function () {
      let scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;

      if (firstLoad) {
        lastScrollTop = scrollTop;
        firstLoad = false;
        return;
      }

      if (Math.abs(scrollTop - lastScrollTop) > 10) {
        if (scrollTop > lastScrollTop) {
          navbar.classList.add("nav-hidden");
        } else {
          navbar.classList.remove("nav-hidden");
        }
      }

      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });

    // hamburger animation
    toggler.addEventListener("click", function () {
      this.classList.toggle("active");
    });

    // close menu outside click
    document.addEventListener("click", function (e) {
      if (
        menu.classList.contains("show") &&
        !menu.contains(e.target) &&
        !toggler.contains(e.target)
      ) {
        menu.classList.remove("show");
        toggler.classList.remove("active");
      }
    });
  });