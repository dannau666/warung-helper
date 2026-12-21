
const KEY = "warungExpenses";

function ambilBiaya() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

function formatRupiah(n) {
  return "Rp" + Number(n).toLocaleString("id-ID");
}

const tanggal = document.getElementById("tanggal");

tanggal.value = new Date().toLocaleDateString("en-CA");

function tampilkanBiaya() {
  const biaya = ambilBiaya();
  const daftar = document.getElementById("daftarBiaya");

  daftar.innerHTML = "";

  let total = 0;

  biaya.forEach((item, index) => {
    total += Number(item.jumlah);

    const row = document.createElement("tr");

    [
      item.tanggal,
      item.nama,
      item.kategori,
      formatRupiah(item.jumlah)
    ].forEach(value => {
      const td = document.createElement("td");
      td.textContent = value;
      row.appendChild(td);
    });

    const aksi = document.createElement("td");
    const hapus = document.createElement("button");

    hapus.textContent = "Hapus";
    hapus.addEventListener("click", () => {
      if (!confirm("Hapus pengeluaran ini?")) return;

      const data = ambilBiaya();
      data.splice(index, 1);
      localStorage.setItem(KEY, JSON.stringify(data));
      tampilkanBiaya();
    });

    aksi.appendChild(hapus);
    row.appendChild(aksi);
    daftar.appendChild(row);
  });

  document.getElementById("totalBiaya").textContent =
    "Total: " + formatRupiah(total);
}

document.getElementById("simpanBiaya").addEventListener("click", () => {
  const nama = document.getElementById("nama").value.trim();
  const kategori = document.getElementById("kategori").value;
  const jumlah = Number(document.getElementById("jumlah").value);

  if (!nama || !Number.isFinite(jumlah) || jumlah <= 0) {
    alert("Isi nama dan jumlah biaya dengan benar!");
    return;
  }

  const biaya = ambilBiaya();

  biaya.push({
    tanggal: tanggal.value,
    nama,
    kategori,
    jumlah
  });

  localStorage.setItem(KEY, JSON.stringify(biaya));

  document.getElementById("nama").value = "";
  document.getElementById("jumlah").value = "";

  tampilkanBiaya();
  alert("Pengeluaran berhasil disimpan!");
});

tampilkanBiaya();
