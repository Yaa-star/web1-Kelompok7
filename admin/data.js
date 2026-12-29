const kolomCari = document.getElementById("searchTim");
const filterStatus = document.getElementById("filterStatus");
const daftarBaris = document.querySelectorAll("tbody tr");
const jumlahHasil = document.getElementById("jumlahHasil");

function tampilkanData() {
    const kataKunci = kolomCari.value.toLowerCase();
    const statusDipilih = filterStatus.value.toLowerCase();

    let totalTampil = 0;

    daftarBaris.forEach(function (baris) {
        const isiBaris = baris.textContent.toLowerCase();

        const cocokPencarian = isiBaris.includes(kataKunci);
        const cocokStatus = isiBaris.includes(statusDipilih);

        if (cocokPencarian && cocokStatus) {
            baris.style.display = "";
            totalTampil++;
        } else {
            baris.style.display = "none";
        }
    });

    jumlahHasil.textContent =
        `Menampilkan ${totalTampil} dari ${daftarBaris.length} data peserta.`;
}

kolomCari.addEventListener("input", tampilkanData);
filterStatus.addEventListener("change", tampilkanData);