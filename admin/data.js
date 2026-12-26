const kolomCari = document.getElementById("searchTim");
const daftarBaris = document.querySelectorAll("tbody tr");

kolomCari.addEventListener("input", function () {
    const kataKunci = kolomCari.value.toLowerCase();

    daftarBaris.forEach(function (baris) {
        const isiBaris = baris.textContent.toLowerCase();

        if (isiBaris.includes(kataKunci)) {
            baris.style.display = "";
        } else {
            baris.style.display = "none";
        }
    });
});