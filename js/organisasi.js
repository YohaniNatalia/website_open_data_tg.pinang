document.addEventListener('DOMContentLoaded', function() {

    // === DARK MODE TOGGLE ===
    const themeToggle = document.getElementById("themeToggle");
    const body = document.body;

    if (localStorage.getItem("theme") === "dark") {
        body.classList.add("dark-mode");
        themeToggle.classList.replace("fa-sun", "fa-moon");
    }

    themeToggle.addEventListener("click", () => {
        body.classList.toggle("dark-mode");
        if (body.classList.contains("dark-mode")) {
            themeToggle.classList.replace("fa-sun", "fa-moon");
            localStorage.setItem("theme", "dark");
        } else {
            themeToggle.classList.replace("fa-moon", "fa-sun");
            localStorage.setItem("theme", "light");
        }
    });

    // === ANIMASI KARTU SAAT SCROLL ===
    const cards = document.querySelectorAll('.card');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        observer.observe(card);
    });

    // === SORTING FUNCTION ===
    const sortSelect = document.getElementById('sort');
    const gridContainer = document.querySelector('.grid-container');

    sortSelect.addEventListener('change', () => {
        const cardsArray = Array.from(gridContainer.children);

        const sortValue = sortSelect.value;

        cardsArray.sort((a, b) => {
            if (sortValue === 'name-asc') {
                return a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent);
            } else if (sortValue === 'name-desc') {
                return b.querySelector('h3').textContent.localeCompare(a.querySelector('h3').textContent);
            } else if (sortValue === 'dataset-count') {
                const countA = parseInt(a.querySelector('p').textContent);
                const countB = parseInt(b.querySelector('p').textContent);
                return countB - countA; // descending
            }
        });

        // Hapus semua card lama
        gridContainer.innerHTML = '';

        // Tambahkan kembali card yang sudah diurutkan
        cardsArray.forEach(card => gridContainer.appendChild(card));
    });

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


