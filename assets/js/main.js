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
