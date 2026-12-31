const kolomCari = document.getElementById("searchTim");
const filterStatus = document.getElementById("filterStatus");
const jumlahHasil = document.getElementById("jumlahHasil");
const tabelPeserta = document.getElementById("tabelPeserta");

const modalDetail = document.getElementById("modalDetailPeserta");
const modalHapus = document.getElementById("modalHapusPeserta");

const formTambah = document.getElementById("formTambahPeserta");
const pesanForm = document.getElementById("pesanForm");
const btnKonfirmasiHapus = document.getElementById("btnKonfirmasiHapus");

const elemenToast = document.getElementById("toastNotifikasi");
const pesanToast = document.getElementById("pesanToast");

const toastBootstrap = bootstrap.Toast.getOrCreateInstance(
    elemenToast,
    {
        delay: 3000
    }
);

function tampilkanToast(pesan, jenis) {
    pesanToast.textContent = pesan;

    // Mengatur warna toast
    elemenToast.classList.remove("text-bg-success", "text-bg-danger");

    if (jenis === "hapus") {
        elemenToast.classList.add("text-bg-danger");
    } else {
        elemenToast.classList.add("text-bg-success");
    }

    toastBootstrap.show();
}


let barisYangAkanDihapus = null;

function buatBadge(status) {
    const badge = document.createElement("span");
    badge.classList.add("badge");

    if (status === "Terverifikasi") {
        badge.classList.add("bg-success");
    } else if (status === "Menunggu") {
        badge.classList.add("bg-warning", "text-dark");
    } else {
        badge.classList.add("bg-danger");
    }

    badge.textContent = status;
    return badge;
}

function buatTombolAksi() {
    const tombolDetail = document.createElement("button");

    tombolDetail.type = "button";
    tombolDetail.className = "btn btn-info btn-sm text-white me-1";
    tombolDetail.textContent = "Detail";
    tombolDetail.setAttribute("data-bs-toggle", "modal");
    tombolDetail.setAttribute("data-bs-target", "#modalDetailPeserta");

    const tombolHapus = document.createElement("button");

    tombolHapus.type = "button";
    tombolHapus.className = "btn btn-danger btn-sm";
    tombolHapus.textContent = "Hapus";
    tombolHapus.setAttribute("data-bs-toggle", "modal");
    tombolHapus.setAttribute("data-bs-target", "#modalHapusPeserta");

    const kolomAksi = document.createElement("td");
    kolomAksi.className = "text-nowrap";

    kolomAksi.append(tombolDetail, tombolHapus);

    return kolomAksi;
}

function tampilkanData() {
    const daftarBaris = tabelPeserta.querySelectorAll("tr");

    const kataKunci = kolomCari.value.toLowerCase().trim();
    const statusDipilih = filterStatus.value.toLowerCase();

    let totalTampil = 0;

    daftarBaris.forEach(function (baris) {
        const kolom = baris.querySelectorAll("td");

        const namaTim = kolom[0].textContent.toLowerCase();
        const kategori = kolom[1].textContent.toLowerCase();
        const ketua = kolom[2].textContent.toLowerCase();
        const status = kolom[3].textContent.toLowerCase();

        const cocokPencarian =
            namaTim.includes(kataKunci) ||
            kategori.includes(kataKunci) ||
            ketua.includes(kataKunci);

        const cocokStatus =
            statusDipilih === "" || status === statusDipilih;

        if (cocokPencarian && cocokStatus) {
            baris.style.display = "";
            totalTampil++;

            baris.querySelector("th").textContent = totalTampil;
        } else {
            baris.style.display = "none";
        }
    });

    jumlahHasil.textContent =
        `Menampilkan ${totalTampil} dari ${daftarBaris.length} data peserta.`;
}

kolomCari.addEventListener("input", tampilkanData);
filterStatus.addEventListener("change", tampilkanData);

modalDetail.addEventListener("show.bs.modal", function (event) {
    const tombol = event.relatedTarget;
    const baris = tombol.closest("tr");

    if (!baris) return;

    const kolom = baris.querySelectorAll("td");

    document.getElementById("detailID").textContent =
        baris.dataset.id || "-";

    document.getElementById("detailNama").textContent =
        kolom[0].textContent.trim();

    document.getElementById("detailKategori").textContent =
        kolom[1].textContent.trim();

    document.getElementById("detailKetua").textContent =
        kolom[2].textContent.trim();

    document.getElementById("detailStatus").textContent =
        kolom[3].textContent.trim();
});

modalHapus.addEventListener("show.bs.modal", function (event) {
    const tombol = event.relatedTarget;

    barisYangAkanDihapus = tombol.closest("tr");

    const namaTim = barisYangAkanDihapus
        .querySelectorAll("td")[0].textContent.trim();

    document.getElementById("namaTimHapus").textContent = namaTim;
});

btnKonfirmasiHapus.addEventListener("click", function () {
    if (barisYangAkanDihapus) {

        barisYangAkanDihapus.remove();

        barisYangAkanDihapus = null;

        tampilkanData();

        modalHapus.addEventListener("hidden.bs.modal", function () {
            tampilkanToast("Peserta berhasil dihapus!", "hapus");
        }, { once: true });

        bootstrap.Modal.getOrCreateInstance(modalHapus).hide();
    }
});

formTambah.addEventListener("submit", function (event) {
    event.preventDefault();

    const id = document.getElementById("idTim").value.trim();
    const nama = document.getElementById("namaTim").value.trim();
    const kategori = document.getElementById("kategoriTim").value;
    const ketua = document.getElementById("ketuaTim").value.trim();
    const status = document.getElementById("statusTim").value;

    pesanForm.classList.add("d-none");
    pesanForm.textContent = "";

    const daftarBaris = tabelPeserta.querySelectorAll("tr");

    let dataDuplikat = false;

    daftarBaris.forEach(function (baris) {
        const namaTim = baris.querySelectorAll("td")[0]
            .textContent.trim().toLowerCase();

        if (
            baris.dataset.id.toLowerCase() === id.toLowerCase() ||
            namaTim === nama.toLowerCase()
        ) {
            dataDuplikat = true;
        }
    });

    if (dataDuplikat) {
        pesanForm.textContent =
            "ID Tim atau Nama Tim sudah terdaftar. Gunakan data lain.";

        pesanForm.classList.remove("d-none");
        return;
    }
    const barisBaru = document.createElement("tr");
    barisBaru.dataset.id = id;

    const nomor = document.createElement("th");
    nomor.scope = "row";
    nomor.textContent = tabelPeserta.querySelectorAll("tr").length + 1;

    const kolomNama = document.createElement("td");
    kolomNama.textContent = nama;

    const kolomKategori = document.createElement("td");
    kolomKategori.textContent = kategori;

    const kolomKetua = document.createElement("td");
    kolomKetua.textContent = ketua;

    const kolomStatus = document.createElement("td");
    kolomStatus.appendChild(buatBadge(status));

    const kolomAksi = buatTombolAksi();

    barisBaru.append(
        nomor,
        kolomNama,
        kolomKategori,
        kolomKetua,
        kolomStatus,
        kolomAksi
    );

    tabelPeserta.appendChild(barisBaru);

    formTambah.reset();

    const modalTambah = document.getElementById("modalTambahPeserta");

    modalTambah.addEventListener("hidden.bs.modal", function () {
        tampilkanToast("Peserta berhasil ditambahkan!", "tambah");
    }, { once: true });

    bootstrap.Modal.getOrCreateInstance(modalTambah).hide();

    tampilkanData();
});

tampilkanData();
