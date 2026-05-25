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

<!-- آخر الصفحة قبل </body> -->
<script>
function switchLang() {
  let path = window.location.pathname;
  let page = path.split("/").pop();

  if (!page.includes("-ar")) {
    let newPage = page.replace(".html", "-ar.html");
    window.location.href = newPage;
  } else {
    let newPage = page.replace("-ar.html", ".html");
    window.location.href = newPage;
  }
}
</script>
</body>