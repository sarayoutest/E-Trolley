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

<script>
function switchLang(event) {
  event.preventDefault();

  let path = window.location.pathname;
  let page = path.split("/").pop();

  let btn = document.getElementById("langToggle");

  // إذا إنجليزي → عربي
  if (!page.includes("-ar")) {
    let newPage = page.replace(".html", "-ar.html");
    localStorage.setItem("lang", "ar");
    window.location.href = newPage;
  } 
  // إذا عربي → إنجليزي
  else {
    let newPage = page.replace("-ar.html", ".html");
    localStorage.setItem("lang", "en");
    window.location.href = newPage;
  }
}
</script>