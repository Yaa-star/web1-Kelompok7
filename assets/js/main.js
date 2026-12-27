// Menu navigasi untuk ponsel
const tombolMenu = document.querySelector(".menu-toggle");
if (tombolMenu) {
  // Tombol baru ditampilkan bila JavaScript aktif
  tombolMenu.hidden = false;
  tombolMenu.addEventListener("click", () => {
    const terbuka = tombolMenu.getAttribute("aria-expanded") === "true";
    tombolMenu.setAttribute("aria-expanded", String(!terbuka));
  });
}

// Validasi untuk formulir pendaftaran
const form = document.querySelector("#form-kontak");
if (form) {
  const status = document.querySelector("#status-form");
  const periksa = (input) => {
    let pesan = "";
    if (input.required && !input.value.trim()) pesan = "Bagian ini wajib diisi.";
    else if (input.type === "email" && !input.validity.valid) pesan = "Format email belum benar.";
    let teks = document.getElementById(input.id + "-error");
    if (!teks) {
      teks = document.createElement("p");
      teks.id = input.id + "-error";
      teks.className = "error";
      input.after(teks);
      input.setAttribute("aria-describedby", teks.id);
    }
    teks.textContent = pesan;
    input.setAttribute("aria-invalid", String(pesan !== ""));
    return pesan === "";
  };
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // halaman tidak dimuat ulang
    const semua = [...form.querySelectorAll("input, select, textarea")];
    const salah = semua.filter((input) => !periksa(input));
    if (salah.length > 0) {
      status.textContent = "Periksa kembali isian yang ditandai.";
      salah[0].focus();
      return;
    }
    status.textContent = "Pendaftaran berhasil (simulasi).";
    form.reset();
  });
}
