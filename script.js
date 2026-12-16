// Årstall i bunnteksten
document.getElementById("year").textContent = new Date().getFullYear();

// Roterende ord i toppen
const rotator = document.querySelector(".rotator");
if (rotator) {
  const words = JSON.parse(rotator.dataset.words);
  let i = 0;
  setInterval(() => {
    rotator.style.opacity = 0;
    setTimeout(() => {
      i = (i + 1) % words.length;
      rotator.textContent = words[i];
      rotator.style.opacity = 1;
    }, 300);
  }, 2800);
}

// Seksjoner glir inn når man scroller
const observer = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observer.unobserve(e.target);
    }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Filtrering av fag
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    document.querySelectorAll(".card").forEach((card) => {
      card.classList.toggle("hidden", f !== "alle" && card.dataset.kategori !== f);
    });
  });
});
