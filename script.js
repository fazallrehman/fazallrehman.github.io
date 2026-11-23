const toggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
toggle?.addEventListener("click", () => {
  const opened = sidebar.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(opened));
});
document.querySelectorAll(".side-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document
      .querySelectorAll(".side-nav a")
      .forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    sidebar.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});
document.getElementById("year").textContent = new Date().getFullYear();
