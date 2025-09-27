const allDatasets = [
        { title: "Data Realisasi Pajak Daerah 2024", org: "Badan Pengelolaan Pajak dan Retribusi Daerah", format: "XLSX", category: "Ekonomi" },
        { title: "Jumlah UMKM Terdaftar per Kelurahan", org: "Dinas Koperasi, Usaha Mikro dan Perdagangan", format: "CSV", category: "Ekonomi" },
        { title: "Data Angka Kemiskinan Kota Tanjungpinang", org: "Dinas Sosial", format: "PDF", category: "Sosial" },
        { title: "Jumlah Penerima Bantuan Sosial (PKH)", org: "Dinas Sosial", format: "XLSX", category: "Sosial" },
        { title: "Jumlah Sekolah dan Guru (SD, SMP, SMA)", org: "Dinas Pendidikan", format: "CSV", category: "Pendidikan" },
        { title: "Angka Partisipasi Sekolah", org: "Dinas Pendidikan", format: "XLSX", category: "Pendidikan" },
        { title: "Data Perkembangan Inflasi Bulanan", org: "TPID Kota Tanjungpinang", format: "PDF", category: "TPID" },
        { title: "Data Kepegawaian Pemerintah Kota", org: "Badan Kepegawaian dan Pengembangan SDM", format: "XLSX", category: "Pemerintahan" },
        { title: "Jumlah Pasien di Puskesmas per Kecamatan", org: "Dinas Kesehatan", format: "CSV", category: "Kesehatan" },
        { title: "Data Cakupan Imunisasi Anak", org: "Dinas Kesehatan", format: "XLSX", category: "Kesehatan" },
        { title: "Panjang Jalan dalam Kondisi Baik", org: "Dinas Pekerjaan Umum dan Penataan Ruang", format: "XLSX", category: "Infrastruktur" },
        { title: "Jumlah Penduduk Berdasarkan Jenis Kelamin", org: "Dinas Kependudukan dan Pencatatan Sipil", format: "CSV", category: "Kependudukan" },
    ];


    document.addEventListener('DOMContentLoaded', () => {

        // --- LOGIKA UNTUK FILTER DATASET BERDASARKAN GRUP ---
        const groupCards = document.querySelectorAll('.group-card');
        const datasetContainer = document.querySelector('.latest-datasets .datasets-grid');
        const latestDatasetsTitle = document.querySelector('.latest-datasets .section-title');

        // Fungsi untuk menampilkan dataset di halaman
        function displayDatasets(datasetsToDisplay) {
            datasetContainer.innerHTML = ''; // Kosongkan kontainer

            if (!datasetsToDisplay || datasetsToDisplay.length === 0) {
                datasetContainer.innerHTML = '<p style="text-align: center; grid-column: 1 / -1;">Dataset tidak ditemukan untuk kategori ini.</p>';
                return;
            }

            // Batasi hanya menampilkan 4 data teratas
            const limitedDatasets = datasetsToDisplay.slice(0, 4);

            limitedDatasets.forEach(item => {
                const datasetCard = document.createElement('div');
                datasetCard.classList.add('dataset-card');
                datasetCard.innerHTML = `
                    <p class="dataset-title">${item.title}</p>
                    <p class="dataset-org">${item.org}</p>
                    <span class="dataset-tag">${item.format}</span>
                `;
                datasetContainer.appendChild(datasetCard);
            });
        }

        // Tambahkan event listener untuk setiap kartu grup
        groupCards.forEach(card => {
            card.addEventListener('click', function() {
                const category = this.getAttribute('data-category');
                latestDatasetsTitle.textContent = `Dataset Kategori: ${category}`;

                const filteredData = allDatasets.filter(dataset => 
                    dataset.category.toLowerCase() === category.toLowerCase()
                );

                displayDatasets(filteredData);
            });
        });

        // Tampilkan 4 dataset pertama sebagai default saat halaman dimuat
        function showInitialDatasets() {
            const initialDatasets = allDatasets.slice(0, 4);
            displayDatasets(initialDatasets);
        }
        
        showInitialDatasets();

        // --- Fitur Animasi Scroll ---
        const observerOptions = {
            root: null, rootMargin: '0px', threshold: 0.1
        };
        const observerCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        };
        const observer = new IntersectionObserver(observerCallback, observerOptions);
        const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
        elementsToAnimate.forEach(el => observer.observe(el));

        // --- Fitur Background Slider di Hero Section ---
        const heroSection = document.querySelector('.hero');
        if (heroSection) {
            const images = [
                'Images/OIP (1) (1).jpg',
                'Images/Kantor-Wali-Kota-Tanjungpinang.jpg',
                'Images/168059482.webp'
            ];
            let currentIndex = 0;
            function changeBackgroundImage() {
                heroSection.style.backgroundImage = `url('${images[currentIndex]}')`;
                currentIndex = (currentIndex + 1) % images.length;
            }
            changeBackgroundImage();
            setInterval(changeBackgroundImage, 5000);
        }
        
        // === DARK MODE TOGGLE ===
        const themeToggle = document.getElementById("themeToggle");
        const body = document.body;

        // Cek tema yang tersimpan di localStorage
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
    });
    // --- Search box di homepage -> redirect ke dataset.html dengan query ---
const searchInputHome = document.getElementById('searchInput');
const searchButtonHome = document.getElementById('searchButton');

function goToDatasetWithQuery(q) {
  const query = (q || '').trim();
  const url = query ? `dataset.html?search=${encodeURIComponent(query)}` : 'dataset.html';
  window.location.href = url;
}

if (searchButtonHome) {
  searchButtonHome.addEventListener('click', () => goToDatasetWithQuery(searchInputHome.value));
}

if (searchInputHome) {
  searchInputHome.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      goToDatasetWithQuery(searchInputHome.value);
    }
  });
}

// Klik "Tag Populer" juga kirim ke dataset.html
document.querySelectorAll('.popular-tags .tag').forEach(tag => {
  tag.addEventListener('click', (e) => {
    e.preventDefault();
    goToDatasetWithQuery(tag.textContent);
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
