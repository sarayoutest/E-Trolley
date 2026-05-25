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
let lang = localStorage.getItem("lang") || "en";

function switchLang() {
  lang = (lang === "en") ? "ar" : "en";
  localStorage.setItem("lang", lang);
  applyLang();
}

function applyLang() {
  // تغيير النصوص
  document.querySelectorAll("[data-en]").forEach(el => {
    el.innerText = lang === "en"
      ? el.getAttribute("data-en")
      : el.getAttribute("data-ar");
  });

  // اتجاه الصفحة
  document.body.dir = (lang === "ar") ? "rtl" : "ltr";

  // تغيير زر اللغة (مهم جداً)
  const btn = document.getElementById("langToggle");
  if (btn) {
    btn.innerText = (lang === "en") ? "EN / AR" : "AR / EN";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  applyLang();
});