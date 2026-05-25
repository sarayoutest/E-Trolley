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

function switchLang() {
  let path = window.location.pathname;
  let page = path.split("/").pop();

  // إنجليزي → عربي
  if (!page.includes("-ar")) {
    let newPage = page.replace(".html", "-ar.html");
    localStorage.setItem("lang", "ar");
    window.location.href = newPage;
  } 
  // عربي → إنجليزي
  else {
    let newPage = page.replace("-ar.html", ".html");
    localStorage.setItem("lang", "en");
    window.location.href = newPage;
  }
}

// تغيير نص الزر حسب اللغة
document.addEventListener("DOMContentLoaded", function () {
  let btn = document.getElementById("langToggle");
  let lang = localStorage.getItem("lang");

  if (!btn) return;

  if (lang === "ar") {
    btn.innerText = "العربية";
  } else {
    btn.innerText = "English";
  }
});