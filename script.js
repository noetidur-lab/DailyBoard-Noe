

const app = document.getElementById("app");

const judul = document.createElement("h2");
judul.textContent = "Selamat datang di DailyBoard!";
app.appendChild(judul);

const tugas = document.createElement("section");
tugas.innerHTML = "<h2>Tugas</h2>"
const catatan = document.createElement("section");
catatan.innerHTML ="<h2>Catatan</h2>"
const cuaca = document.createElement("section");
cuaca.innerHTML ="<h2>Cuaca</h2>"

app.appendChild(tugas);
app.appendChild(catatan);
app.appendChild(cuaca);

const input = document.createElement("input")
input.placeholder = "Masukan nama tugas";
const tombol = document.createElement("button")
tombol.textContent = "Tambahkan"

tugas.appendChild(input);
tugas.appendChild(tombol);

tombol.addEventListener("click",() => {
  console.log(input.value)
})

let daftarTugas = [];
  
    const daftar= document.createElement("ul");
    daftar.id = "daftar-tugas";
    tugas.appendChild(daftar);

    const labelFilter = document.createElement("span");
    labelFilter.textContent = "Filter: ";
    const tombolSemua = document.createElement("button");
    tombolSemua.textContent = "Semua";
    const tombolSelesai = document.createElement("button");
    tombolSelesai.textContent = "Selesai";
    const tombolbelumSelesai = document.createElement("button");
    tombolbelumSelesai.textContent = "Belum Selesai";

    tugas.appendChild(tombolSemua);
    tugas.appendChild(tombolSelesai);
    tugas.appendChild(tombolbelumSelesai);
  
    tombol.addEventListener("click", () => {
      if (input.value.trim() === ""){
        return
      }

      daftarTugas.push({ id: Date.now(), nama: input.value, selesai: false});


      input.value = "";

      renderTugas();

  })

  function renderTugas(filter = "semua"){
    const list = document.getElementById("daftar-tugas");
    list.innerHTML = "";

    const tugasTersaring = daftarTugas.filter((tugas )=>  {
        if (filter == "selesai"){return tugas.selesai;
        }
        if (filter == "belum selesai"){ return ! tugas.selesai;
        }
        return true;
    
    });

    tugasTersaring.forEach((tugas) => {
        const li = document.createElement("li");
        li.textContent = tugas.nama;
        li.style.textDecoration = tugas.selesai ? "line-through" : "none";
        li.addEventListener("click", () => toggleSelesai(tugas.id));

    const tombolHapus = document.createElement("button");
    tombolHapus.textContent = "Hapus";

    tombolHapus.addEventListener("click", (event) => {
      event.stopPropagation();

      daftarTugas = daftarTugas.filter((item) =>{
        return item.id !== tugas.id;

      });

        renderTugas(filter);

      });

      li.appendChild(tombolHapus);
      daftar.appendChild(li);
    });

    }

    tombolSemua.addEventListener("click", () => {
      renderTugas("semua");
    });

    tombolSelesai.addEventListener("click", () => {
      renderTugas("selesai");
    });

    tombolbelumSelesai.addEventListener("click", () => {
      renderTugas("belum selesai");
    });

  function toggleSelesai(id){
    daftarTugas = daftarTugas.map((tugas) => {
      return tugas.id === id ? {...tugas,selesai: !tugas.selesai}:tugas;
    });
    renderTugas();
  }

  //ubah kodingan ini menjadi pastikan seluruh perubahan data tugas (tambah, hapus, tandai selesai) otomatis tersimpan ke localstorage dan data dimuat kembali saat halaman dibuka ulang

function simpanKeStorage() {
  localStorage.setItem("daftarTugas", JSON.stringify(daftarTugas));
}

function muatDariStorage() {
  const data = localStorage.getItem("daftarTugas");
  daftarTugas = data ? JSON.parse(data) : [];
}

function tambahTugas(nama) {
  if (!validasiInput(nama)) {
    return;
  }

  daftarTugas.push({
    id: Date.now(),
    nama: nama.trim(),
    selesai: false
  });

  simpanKeStorage();
  renderTugas();
}

function hapusTugas(id) {
  daftarTugas = daftarTugas.filter((tugas) => {
    return tugas.id !== id;
  });

  simpanKeStorage();
  renderTugas();
}

function toggleSelesai(id) {
  daftarTugas = daftarTugas.map((tugas) => {
    return tugas.id === id
      ? { ...tugas, selesai: !tugas.selesai }
      : tugas;
  });

  simpanKeStorage();
  renderTugas();
}

tombol.addEventListener("click", () => {
  if (!validasiInput(input.value)) {
    return;
  }

  tambahTugas(input.value);
  input.value = "";
});

window.addEventListener("DOMContentLoaded", () => {
  muatDariStorage();
  renderTugas();
});

let daftarCatatan = [];

function simpanCatatanKeStorage() {
  localStorage.setItem(
    "daftarCatatan",
    JSON.stringify(daftarCatatan)
  );
}

function muatCatatanDariStorage() {
  const data = localStorage.getItem("daftarCatatan");
  daftarCatatan = data ? JSON.parse(data) : [];
}

const formCatatan = document.createElement("form");
const textareaCatatan = document.createElement("textarea");
textareaCatatan.placeholder = "Tulis catatan cepat...";
textareaCatatan.maxLength = 500;

const tombolTambahCatatan = document.createElement("button");
tombolTambahCatatan.type = "submit";
tombolTambahCatatan.textContent = "Tambah Catatan";

formCatatan.appendChild(textareaCatatan);
formCatatan.appendChild(tombolTambahCatatan);

catatan.appendChild(formCatatan);

const daftarCatatanElement = document.createElement("div");
daftarCatatanElement.id = "daftar-catatan";
catatan.appendChild(daftarCatatanElement);

function tambahCatatan(isi) {
  if (!validasiInput(isi, 500)) {
    return;
  }

  daftarCatatan.push({
    id: Date.now(),
    isi: isi.trim(),
    tanggal: new Date().toLocaleDateString("id-ID")
  });

  simpanCatatanKeStorage();
  renderCatatan();

  textareaCatatan.value = "";
}

function hapusCatatan(id) {
  daftarCatatan = daftarCatatan.filter((catatan) => {
    return catatan.id !== id;
  });

  simpanCatatanKeStorage();
  renderCatatan();
}

function editCatatan(id, isiBaru) {
  if (!validasiInput(isiBaru, 500)) {
    return;
  }

  daftarCatatan = daftarCatatan.map((catatan) => {
    return catatan.id === id
      ? { ...catatan, isi: isiBaru.trim() }
      : catatan;
  });

  simpanCatatanKeStorage();
  renderCatatan();
}

function renderCatatan() {
  daftarCatatanElement.innerHTML = "";

  daftarCatatan.forEach((catatan) => {
    const kartu = document.createElement("div");
    kartu.className = "catatan-item";

    const isi = document.createElement("p");
    isi.textContent = catatan.isi;

    const tanggal = document.createElement("small");
    tanggal.textContent = catatan.tanggal;

    const tombolHapus = document.createElement("button");
    tombolHapus.textContent = "Hapus";

    tombolHapus.addEventListener("click", () => {
      hapusCatatan(catatan.id);
    });

    kartu.addEventListener("dblclick", () => {
      const isiBaru = prompt(
        "Ubah catatan:",
        catatan.isi
      );

      if (isiBaru !== null) {
        editCatatan(catatan.id, isiBaru);
      }
    });

    kartu.appendChild(isi);
    kartu.appendChild(tanggal);
    kartu.appendChild(tombolHapus);

    daftarCatatanElement.appendChild(kartu);
  });
}

formCatatan.addEventListener("submit", (event) => {
  event.preventDefault();
  tambahCatatan(textareaCatatan.value);
});

window.addEventListener("DOMContentLoaded", () => {
  muatCatatanDariStorage();
  renderCatatan();
});


function editTugas(id, namaBaru) {
  if (!validasiInput(namaBaru)) {
    return;
  }

  daftarTugas = daftarTugas.map((tugas) => {
    return tugas.id === id
      ? { ...tugas, nama: namaBaru.trim() }
      : tugas;
  });

  simpanKeStorage();
  renderTugas();
}

function validasiInput(nilai, maksimal = 100) {
  if (nilai.trim() === "") {
    alert("Input tidak boleh kosong!");
    return false;
  }

  if (nilai.trim().length > maksimal) {
    alert(`Input maksimal ${maksimal} karakter!`);
    return false;
  }

  return true;
}

function aktifkanEditTugas() {
  const itemTugas = document.querySelectorAll(".tugas-item");

  itemTugas.forEach((item) => {
    item.addEventListener("dblclick", () => {
      const id = Number(item.dataset.id);
      const tugas = daftarTugas.find((tugas) => {
        return tugas.id === id;
      });

      if (!tugas) {
        return;
      }

      const namaBaru = prompt(
        "Ubah nama tugas:",
        tugas.nama
      );

      if (namaBaru !== null) {
        editTugas(id, namaBaru);
      }
    });
  });
}

async function ambilKutipan() {
  const kutipan = document.getElementById("kutipan-harian");

  kutipan.textContent = "Memuat kutipan...";

  try {
    const res = await fetch(
      "https://api.quotable.io/random"
    );

    if (!res.ok) {
      throw new Error("Gagal mengambil kutipan");
    }

    const data = await res.json();

    kutipan.textContent =
      `"${data.content}" - ${data.author}`;
  } catch (error) {
    console.error(error);

    kutipan.textContent =
      "Gagal memuat kutipan hari ini.";
  }
}

const kutipanSection = document.createElement("section");
kutipanSection.innerHTML = `
  <h2>Kutipan Hari Ini</h2>
  <p id="kutipan-harian">Memuat kutipan...</p>
`;

app.appendChild(kutipanSection);

ambilKutipan();

const formCuaca = document.createElement("form");

const inputKota = document.createElement("input");
inputKota.type = "text";
inputKota.placeholder = "Masukkan nama kota";
inputKota.value = "Jakarta";

const tombolCuaca = document.createElement("button");
tombolCuaca.type = "submit";
tombolCuaca.textContent = "Cek Cuaca";

const infoCuaca = document.createElement("div");
infoCuaca.id = "info-cuaca";
infoCuaca.textContent = "Masukkan nama kota untuk melihat cuaca.";

formCuaca.appendChild(inputKota);
formCuaca.appendChild(tombolCuaca);

cuaca.appendChild(formCuaca);
cuaca.appendChild(infoCuaca);

async function ambilCuaca(kota) {
  if (kota.trim() === "") {
    infoCuaca.textContent = "Nama kota tidak boleh kosong.";
    return;
  }

  infoCuaca.textContent = "Memuat cuaca...";

  try {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        kota
      )}&count=1&language=id&format=json`
    );

    if (!geoRes.ok) {
      throw new Error("Gagal mencari kota.");
    }

    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("Kota tidak ditemukan.");
    }

    const lokasi = geoData.results[0];

    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lokasi.latitude}&longitude=${lokasi.longitude}&current=temperature_2m,weather_code,wind_speed_10m&timezone=auto`
    );

    if (!weatherRes.ok) {
      throw new Error("Gagal mengambil data cuaca.");
    }

    const weatherData = await weatherRes.json();

    const suhu =
      weatherData.current.temperature_2m;

    const angin =
      weatherData.current.wind_speed_10m;

    const kode =
      weatherData.current.weather_code;

    infoCuaca.innerHTML = `
      <div class="cuaca-card">
        <h3>${lokasi.name}</h3>
        <p>${suhu}°C</p>
        <p>${deskripsiCuaca(kode)}</p>
        <p>Kecepatan angin: ${angin} km/jam</p>
      </div>
    `;
  } catch (error) {
    console.error(error);

    infoCuaca.textContent =
      `Gagal memuat cuaca: ${error.message}`;
  }
}

function deskripsiCuaca(kode) {
  const kondisi = {
    0: "Cerah",
    1: "Cerah berawan",
    2: "Berawan sebagian",
    3: "Mendung",
    45: "Berkabut",
    48: "Kabut tebal",
    51: "Gerimis ringan",
    53: "Gerimis",
    55: "Gerimis lebat",
    61: "Hujan ringan",
    63: "Hujan",
    65: "Hujan lebat",
    71: "Salju ringan",
    73: "Salju",
    75: "Salju lebat",
    80: "Hujan lokal",
    81: "Hujan",
    82: "Hujan sangat lebat",
    95: "Badai petir",
    96: "Badai petir dengan hujan es",
    99: "Badai petir dengan hujan es lebat"
  };

  return kondisi[kode] || "Kondisi cuaca tidak diketahui";
}

formCuaca.addEventListener("submit", (event) => {
  event.preventDefault();
  ambilCuaca(inputKota.value);
});

async function muatSemuaWidget() {
  const status = document.getElementById("status");

  status.textContent = "Memuat data...";

  try {
    await Promise.all([
      ambilKutipan(),
      ambilCuaca(inputKota.value)
    ]);

    status.textContent = "Data berhasil dimuat";
  } catch (error) {
    console.error(error);

    status.textContent =
      "Gagal memuat beberapa widget.";
  }
}

window.addEventListener("DOMContentLoaded", () => {
  muatSemuaWidget();
});

function aktifkanDragDrop() {
  const itemTugas =
    document.querySelectorAll(".tugas-item");

  itemTugas.forEach((item) => {
    item.setAttribute("draggable", true);

    item.addEventListener("dragstart", (event) => {
      event.dataTransfer.setData(
        "text/plain",
        item.dataset.id
      );

      item.classList.add("dragging");
    });

    item.addEventListener("dragend", () => {
      item.classList.remove("dragging");
    });
  });

  const list =
    document.getElementById("daftar-tugas");

  list.addEventListener("dragover", (event) => {
    event.preventDefault();
  });

  list.addEventListener("drop", (event) => {
    event.preventDefault();

    const id = Number(
      event.dataTransfer.getData("text/plain")
    );

    const itemTarget =
      event.target.closest(".tugas-item");

    if (!itemTarget) {
      return;
    }

    const idTarget = Number(itemTarget.dataset.id);

    if (id === idTarget) {
      return;
    }

    const indexAsal = daftarTugas.findIndex(
      (tugas) => tugas.id === id
    );

    const indexTujuan = daftarTugas.findIndex(
      (tugas) => tugas.id === idTarget
    );

    if (indexAsal === -1 || indexTujuan === -1) {
      return;
    }

    const [tugasDipindahkan] =
      daftarTugas.splice(indexAsal, 1);

    daftarTugas.splice(
      indexTujuan,
      0,
      tugasDipindahkan
    );

    simpanKeStorage();
    renderTugas();
    aktifkanDragDrop();
  });
}

window.addEventListener("DOMContentLoaded", () => {
  aktifkanDragDrop();
});

const toolbar = document.createElement("div");
toolbar.className = "toolbar";

const cariTugas = document.createElement("input");
cariTugas.id = "cari-tugas";
cariTugas.type = "text";
cariTugas.placeholder = "Cari tugas...";

const tombolTema = document.createElement("button");
tombolTema.id = "toggle-tema";
tombolTema.textContent = "Dark Mode";

toolbar.appendChild(cariTugas);
toolbar.appendChild(tombolTema);

app.insertBefore(toolbar, app.firstChild);

function muatTema() {
  const tema = localStorage.getItem("tema");

  if (tema === "gelap") {
    document.body.classList.add("dark-mode");
    tombolTema.textContent = "☀️ Light Mode";
  } else {
    document.body.classList.remove("dark-mode");
    tombolTema.textContent = "Dark Mode";
  }
}

tombolTema.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const modeAktif =
    document.body.classList.contains("dark-mode");

  localStorage.setItem(
    "tema",
    modeAktif ? "gelap" : "terang"
  );

  tombolTema.textContent =
    modeAktif ? " Light Mode" : "Dark Mode";
});

cariTugas.addEventListener("input", () => {
  renderTugas();
});

muatTema();