/* ===============================
   SMOOTH SCROLLING (NAV LINKS)
================================ */
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

/* ===============================
   HERO PARALLAX EFFECT (3D MOUSE)
================================ */
const layers = document.querySelectorAll(".parallax-layer");

document.addEventListener("mousemove", (e) => {
  let x = (window.innerWidth / 2 - e.pageX) / 40;
  let y = (window.innerHeight / 2 - e.pageY) / 40;

  layers.forEach((layer, index) => {
    let depth = (index + 1) * 15;
    layer.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
  });
});

/* ===============================
   REVEAL ON SCROLL EFFECT
================================ */
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach(section => {
    let windowHeight = window.innerHeight;
    let sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < windowHeight - 100) {
      section.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

