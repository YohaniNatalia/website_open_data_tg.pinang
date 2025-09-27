// Ini adalah sumber data utama untuk semua dataset.
// Tambahkan semua data Anda di sini.
const allDatasets = [
    {
        title: "Data Realisasi Pajak Daerah",
        org: "Badan Pengelolaan Pajak dan Retribusi Daerah",
        format: "XLSX",
        category: "Ekonomi"
    },
    {
        title: "Indeks Pembangunan Manusia (IPM)",
        org: "Badan Perencanaan, Penelitian, dan Pengembangan",
        format: "CSV",
        category: "Sosial"
    },
    {
        title: "Jumlah Sekolah, Guru, dan Murid",
        org: "Dinas Pendidikan",
        format: "PDF",
        category: "Pendidikan"
    },
    {
        title: "Data Laju Inflasi Kota",
        org: "Dinas Perdagangan dan Perindustrian",
        format: "XLSX",
        category: "TPID"
    },
    {
        title: "Jumlah Aparatur Sipil Negara (ASN)",
        org: "Badan Kepegawaian dan Pengembangan SDM",
        format: "XLSX",
        category: "Pemerintahan"
    },
    {
        title: "Data Penderita Demam Berdarah (DBD)",
        org: "Dinas Kesehatan, Pengendalian Penduduk & KB",
        format: "CSV",
        category: "Kesehatan"
    },
    {
        title: "Panjang Jalan dalam Kondisi Baik",
        org: "Dinas Pekerjaan Umum dan Penataan Ruang",
        format: "XLSX",
        category: "Infrastruktur"
    },
    {
        title: "Jumlah Penduduk Berdasarkan Jenis Kelamin",
        org: "Dinas Kependudukan dan Pencatatan Sipil",
        format: "CSV",
        category: "Kependudukan"
    },
    {
        title: "Produk Domestik Regional Bruto (PDRB)",
        org: "Badan Perencanaan, Penelitian, dan Pengembangan",
        format: "PDF",
        category: "Ekonomi"
    },
    {
        title: "Angka Partisipasi Sekolah",
        org: "Dinas Pendidikan",
        format: "XLSX",
        category: "Pendidikan"
    }
    // ... tambahkan dataset lainnya di sini
];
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
