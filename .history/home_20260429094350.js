let lang = localStorage.getItem("lang") || "en";

function applyLang() {
  document.querySelectorAll("[data-en]").forEach(el => {
    el.innerText = lang === "en"
      ? el.getAttribute("data-en")
      : el.getAttribute("data-ar");
  });

  // اتجاه الصفحة
  document.documentElement.lang = lang;
  document.body.dir = (lang === "ar") ? "rtl" : "ltr";
}

function switchLang() {
  lang = (lang === "en") ? "ar" : "en";
  localStorage.setItem("lang", lang);
  applyLang();
}

// عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", applyLang);


const slider = document.querySelector(".services-slider");

let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener("mousedown", (e) => {
  isDown = true;
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener("mouseleave", () => {
  isDown = false;
});

slider.addEventListener("mouseup", () => {
  isDown = false;
});

slider.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 2;
  slider.scrollLeft = scrollLeft - walk;
});
