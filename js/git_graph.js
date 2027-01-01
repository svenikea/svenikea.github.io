document.getElementById("year").textContent = new Date().getFullYear();

// Play each illustration only while it is on screen
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) =>
        entry.target.classList.toggle("seen", entry.isIntersecting),
      );
    },
    { threshold: 0.4 },
  );
  document.querySelectorAll(".job-art").forEach((art) => observer.observe(art));
}
