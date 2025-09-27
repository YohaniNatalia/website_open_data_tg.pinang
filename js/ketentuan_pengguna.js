document.addEventListener("DOMContentLoaded", function() {
    // Animasi saat scroll
    const animateOnScrollElements = document.querySelectorAll(".animate-on-scroll");

    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateOnScrollElements.forEach(element => {
        observer.observe(element);
    });
});
document.addEventListener("DOMContentLoaded", function() {
    const ketentuanLink = document.getElementById("ketentuan-link");

    if (ketentuanLink) {
        ketentuanLink.addEventListener("click", function(e) {
            e.preventDefault(); // Mencegah perilaku default tautan
            // Ganti 'path/to/your/Ketentuan_Penggunaan.pdf' dengan path sebenarnya ke file PDF Anda
            window.open("Ketentuan_Penggunaan.pdf", "_blank");
        });
    }
});
// === DARK MODE TOGGLE ===
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// cek kalau ada preferensi di localStorage
if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    themeToggle.classList.remove("fa-sun");
    themeToggle.classList.add("fa-moon");
}

themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        themeToggle.classList.remove("fa-sun");
        themeToggle.classList.add("fa-moon");
        localStorage.setItem("theme", "dark");
    } else {
        themeToggle.classList.remove("fa-moon");
        themeToggle.classList.add("fa-sun");
        localStorage.setItem("theme", "light");
    }
});
// ==== Back to Navbar / Back to Top ====
(function () {
  const btn = document.getElementById('backToNav');
  if (!btn) return;

  const showAt = 200; // px – mulai tampil setelah user scroll 200px

  const onScroll = () => {
    if (window.scrollY > showAt) {
      btn.classList.add('is-visible');
    } else {
      btn.classList.remove('is-visible');
    }
  };

  const onClick = (e) => {
    e.preventDefault();
    const topAnchor = document.getElementById('top');
    if (topAnchor) {
      topAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', onClick);
  onScroll();
})();





