document.addEventListener("DOMContentLoaded", function() {
    
    // === DARK MODE TOGGLE ===
    const themeToggle = document.getElementById("themeToggle");
    const body = document.body;

    // Cek tema dari localStorage saat halaman dimuat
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

    // === ANIMASI KARTU SAAT SCROLL (INTERSECTION OBSERVER) ===
    const cards = document.querySelectorAll(".card");
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        observer.observe(card);
    });

});
document.addEventListener('DOMContentLoaded', function() {
    // Fungsi untuk mengurutkan grup
    function sortGroups(criteria) {
        const gridContainer = document.getElementById('groupGrid');
        const cards = Array.from(gridContainer.getElementsByClassName('card'));
        
        // Simpan urutan asli untuk referensi
        const originalOrder = cards.map(card => card.outerHTML);
        
        // Urutkan kartu berdasarkan kriteria
        cards.sort((a, b) => {
            switch(criteria) {
                case 'name-asc':
                    return a.dataset.name.localeCompare(b.dataset.name);
                case 'name-desc':
                    return b.dataset.name.localeCompare(a.dataset.name);
                case 'dataset-count':
                    return parseInt(b.dataset.count) - parseInt(a.dataset.count);
                default:
                    return 0;
            }
        });
        
        // Hapus semua kartu dari container
        while (gridContainer.firstChild) {
            gridContainer.removeChild(gridContainer.firstChild);
        }
        
        // Tambahkan kartu yang sudah diurutkan
        cards.forEach(card => {
            gridContainer.appendChild(card);
        });
    }
    
    // Event listener untuk dropdown pengurutan
    const sortSelect = document.getElementById('sort');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortGroups(this.value);
        });
    }
    
    // Fungsi pencarian
    const searchForm = document.getElementById('main-search-form');
    const searchInput = document.getElementById('main-search-input');
    
    if (searchForm && searchInput) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            filterGroups(searchInput.value.trim());
        });
        
        searchInput.addEventListener('input', function() {
            filterGroups(this.value.trim());
        });
    }
    
    function filterGroups(query) {
        const cards = document.querySelectorAll('.grid-container .card');
        
        cards.forEach(card => {
            const groupName = card.querySelector('h3').textContent.toLowerCase();
            const datasetCount = card.querySelector('p').textContent.toLowerCase();
            
            if (groupName.includes(query.toLowerCase()) || 
                datasetCount.includes(query.toLowerCase())) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    // Dark mode toggle (jika belum ada)
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        // Cek tema yang tersimpan di localStorage
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
            themeToggle.classList.replace('fa-sun', 'fa-moon');
        }
        
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            
            if (document.body.classList.contains('dark-mode')) {
                themeToggle.classList.replace('fa-sun', 'fa-moon');
                localStorage.setItem('theme', 'dark');
            } else {
                themeToggle.classList.replace('fa-moon', 'fa-sun');
                localStorage.setItem('theme', 'light');
            }
        });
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
