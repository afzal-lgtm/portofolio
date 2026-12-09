// JavaScript portofolio Andi Pratama
// Dipasang di ketiga halaman dengan defer
// 1. Daftar keahlian (halaman Beranda)
const skills = [
{ nama: "HTML", level: "Menengah" },
{ nama: "CSS", level: "Menengah" },
{ nama: "Git dan GitHub", level: "Dasar" },
{ nama: "Desain poster dengan Canva", level: "Mahir" },
];
skills.push({ nama: "JavaScript", level: "Dasar" });
const daftarSkill = document.querySelector("#daftar-skill");
const jumlahSkill = document.querySelector("#jumlah-skill");
if (daftarSkill) {
skills.forEach((skill) => {
const item = document.createElement("li");
item.textContent = `${skill.nama} (${skill.level})`;
daftarSkill.appendChild(item);
});
jumlahSkill.textContent = `Ada ${skills.length} keahlian yang
sedang saya kembangkan.`;
}
// 2. Tema gelap (semua halaman)
const tombolTema = document.querySelector("#tombol-tema");
tombolTema.addEventListener("click", () => {
document.body.classList.toggle("gelap");
if (document.body.classList.contains("gelap")) {
tombolTema.textContent = "Mode Terang";
} else {
tombolTema.textContent = "Mode Gelap";
}
});
// 3. Penghitung karakter pesan (halaman Kontak)
const kotakPesan = document.querySelector("#pesan");
const hitungKarakter = document.querySelector("#hitung-karakter");
if (kotakPesan) {
kotakPesan.addEventListener("input", () => {
hitungKarakter.textContent = `${kotakPesan.value.length}/300
karakter`;
});
}

// 4. Daftar proyek dan filter (halaman Proyek)

// A. Data proyek (1 sampai 6)
const proyek = [
  {
    judul: "Halaman Profil Pertama",
    kategori: "HTML",
    gambar: "img/tampilan-portofolio.png",
    alt: "Tangkapan layar halaman profil Muhammad Afzal",
    deskripsi: "Halaman web pertama saya, dibuat dengan HTML dasar.",
  },
  {
    judul: "Form Kontak",
    kategori: "HTML",
    gambar: "img/komtak.png",
    alt: "Tangkapan layar form kontak berisi lima isian",
    deskripsi: "Form dengan label dan validasi bawaan browser.",
  },
  {
    judul: "Tabel Jadwal Belajar",
    kategori: "HTML",
    gambar: "img/tabeljadwal.png",
    alt: "Tangkapan layar tabel jadwal belajar mandiri",
    deskripsi: "Jadwal belajar mingguan dengan thead dan tbody.",
  },
  {
    judul: "Portofolio Responsif",
    kategori: "CSS",
    gambar: "img/portofolio.png",
    alt: "Tangkapan layar portofolio di ponsel dan laptop",
    deskripsi: "Rapi di ponsel, tablet, dan laptop dengan Flexbox.",
  },
  {
    judul: "Kalkulator Nilai Rapor",
    kategori: "JavaScript",
    gambar: "img/kalkulator.png",
    alt: "Tangkapan layar hasil kalkulator nilai di Console",
    deskripsi: "Rata-rata dan predikat nilai dengan fungsi JavaScript.",
  },
  {
    judul: "Lima Soal Logika",
    kategori: "JavaScript",
    gambar: "img/logika.png",
    alt: "Tangkapan layar hasil uji lima soal logika",
    deskripsi: "Lima fungsi logika yang masing-masing diuji 3 masukan.",
  },
];

// B. Mengambil wadah kartu dan paragraf jumlah
const daftarProyek = document.querySelector("#daftar-proyek");
const jumlahProyek = document.querySelector("#jumlah-proyek");

// C. Fungsi untuk membuat kartu proyek
function buatKartu(item) {
  return `
    <article class="kartu">
      <span class="label">${item.kategori}</span>
      <h3>${item.judul}</h3>
      <img src="${item.gambar}" alt="${item.alt}" width="280">
      <p>${item.deskripsi}</p>
    </article>`;
}

// D. Fungsi untuk menampilkan kartu proyek
function tampilkanProyek(daftar) {
  const semuaKartu = daftar.map((item) => buatKartu(item));

  daftarProyek.innerHTML = semuaKartu.join("");

  jumlahProyek.textContent =
    `Menampilkan ${daftar.length} dari ${proyek.length} proyek`;
}

// E. Fungsi untuk menjalankan filter
function pasangFilter(idTombol, kategori) {
  const tombol = document.querySelector(idTombol);

  if (!tombol) return;

  tombol.addEventListener("click", () => {

    // Menghapus tanda aktif dari tombol sebelumnya
    const tombolAktif = document.querySelector(
      ".tombol-filter.aktif"
    );

    if (tombolAktif) {
      tombolAktif.classList.remove("aktif");
    }

    // Memberikan tanda aktif pada tombol yang diklik
    tombol.classList.add("aktif");

    // Menampilkan proyek sesuai kategori
    if (kategori === "Semua") {
      tampilkanProyek(proyek);
    } else {
      const hasil = proyek.filter(
        (item) => item.kategori === kategori
      );

      tampilkanProyek(hasil);
    }
  });
}

// F. Menjalankan semua fungsi
if (daftarProyek && jumlahProyek) {

  // Menampilkan semua proyek saat halaman dibuka
  tampilkanProyek(proyek);

  // Memasang tombol filter
  pasangFilter("#filter-semua", "Semua");
  pasangFilter("#filter-html", "HTML");
  pasangFilter("#filter-css", "CSS");
  pasangFilter("#filter-javascript", "JavaScript");
}