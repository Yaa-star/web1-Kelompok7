// Hitung mundur pendaftaran (waktu WITA)
const teks = document.querySelector("#hitung-mundur");
const buka = new Date("2027-02-01T00:00:00+08:00");
const tutup = new Date("2027-02-20T23:59:59+08:00");
const satuHari = 24 * 60 * 60 * 1000;

function perbarui() {
  const sekarang = new Date();
  if (sekarang < buka) {
    const hari = Math.ceil((buka - sekarang) / satuHari);
    teks.textContent = `Pendaftaran dibuka ${hari} hari lagi.`;
  } else if (sekarang <= tutup) {
    const hari = Math.ceil((tutup - sekarang) / satuHari);
    teks.textContent = `Pendaftaran ditutup ${hari} hari lagi.`;
  } else {
    teks.textContent = "Pendaftaran sudah ditutup.";
  }
}

perbarui();
setInterval(perbarui, 60000);