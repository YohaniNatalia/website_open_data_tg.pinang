document.addEventListener('DOMContentLoaded', () => {

    // === DARK MODE TOGGLE ===
    const themeToggle = document.getElementById("themeToggle");
    const body = document.body;

    // Cek tema yang tersimpan di localStorage saat halaman dimuat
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

    // === FILTER SIDEBAR YANG BISA DIBUKA/TUTUP ===
    const filterGroups = document.querySelectorAll('.filter-group');
    filterGroups.forEach((group, index) => {
        const title = group.querySelector('.filter-title');
        title.addEventListener('click', () => {
            group.classList.toggle('collapsed');
        });

        // Ciutkan semua filter kecuali yang pertama secara default
        if (index > 0) {
            group.classList.add('collapsed');
        }
    });

    // === FUNGSI PENCARIAN DATASET ===
    const searchForm = document.getElementById('main-search-form');
    const searchInput = document.getElementById('main-search-input');
    const datasetListContainer = document.querySelector('.dataset-list');
    const allDatasetItems = document.querySelectorAll('.dataset-item');
    const datasetCountElement = document.getElementById('dataset-count');

    const filterDatasets = (query) => {
        const searchTerm = query.toLowerCase().trim();
        let resultsFound = 0;
        
        // Hapus pesan "tidak ditemukan" yang mungkin ada sebelumnya
        const existingNoResultsMessage = datasetListContainer.querySelector('.no-results-message');
        if (existingNoResultsMessage) {
            existingNoResultsMessage.remove();
        }

        allDatasetItems.forEach(item => {
            const title = item.querySelector('.dataset-title')?.textContent.toLowerCase() || '';
            const description = item.querySelector('.dataset-description')?.textContent.toLowerCase() || '';
            const organization = item.querySelector('.dataset-org')?.textContent.toLowerCase() || '';
            
            if (title.includes(searchTerm) || description.includes(searchTerm) || organization.includes(searchTerm)) {
                item.style.display = 'block';
                resultsFound++;
            } else {
                item.style.display = 'none';
            }
        });

        // Update jumlah dataset yang ditemukan
        datasetCountElement.textContent = `${resultsFound} Dataset Ditemukan`;

        // Tampilkan pesan jika tidak ada hasil
        if (resultsFound === 0) {
            const noResultsMessage = document.createElement('p');
            noResultsMessage.className = 'no-results-message';
            noResultsMessage.textContent = `Dataset yang cocok dengan pencarian "${query}" tidak ditemukan.`;
            noResultsMessage.style.textAlign = 'center';
            datasetListContainer.appendChild(noResultsMessage);
        }
    };

    // Event listener untuk form pencarian
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        filterDatasets(searchInput.value);
    });

    // Cek jika ada parameter pencarian dari halaman lain (misal: index.html)
    const urlParams = new URLSearchParams(window.location.search);
    const searchQueryFromURL = urlParams.get('search');
    if (searchQueryFromURL) {
        searchInput.value = searchQueryFromURL; // Isi kolom pencarian
        filterDatasets(searchQueryFromURL);    // Langsung filter
    }
});
// GANTI FUNGSI LAMA DENGAN YANG BARU INI
const filterDatasets = (query) => {
    // 1. Pecah query menjadi beberapa kata kunci (keywords) berdasarkan spasi
    //    Regex /\s+/ digunakan untuk menangani jika ada spasi lebih dari satu
    const keywords = query.toLowerCase().trim().split(/\s+/).filter(k => k);

    let resultsFound = 0;
    
    const existingNoResultsMessage = datasetListContainer.querySelector('.no-results-message');
    if (existingNoResultsMessage) {
        existingNoResultsMessage.remove();
    }

    allDatasetItems.forEach(item => {
        // 2. Gabungkan semua teks dari dataset (judul, deskripsi, organisasi) menjadi satu
        const title = item.querySelector('.dataset-title')?.textContent.toLowerCase() || '';
        const description = item.querySelector('.dataset-description')?.textContent.toLowerCase() || '';
        const organization = item.querySelector('.dataset-org')?.textContent.toLowerCase() || '';
        const itemText = `${title} ${description} ${organization}`;

        // 3. Cek apakah SEMUA keyword yang dicari ada di dalam teks dataset
        //    Metode .every() akan mengembalikan true hanya jika semua keyword cocok
        const isMatch = keywords.every(keyword => itemText.includes(keyword));
        
        if (isMatch) {
            item.style.display = 'block';
            resultsFound++;
        } else {
            item.style.display = 'none';
        }
    });

    datasetCountElement.textContent = `${resultsFound} Dataset Ditemukan`;

    if (resultsFound === 0 && query.trim() !== '') {
        const noResultsMessage = document.createElement('p');
        noResultsMessage.className = 'no-results-message';
        noResultsMessage.textContent = `Dataset yang cocok dengan pencarian "${query}" tidak ditemukan.`;
        noResultsMessage.style.textAlign = 'center';
        datasetListContainer.appendChild(noResultsMessage);
    }
};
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
