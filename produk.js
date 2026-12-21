
const form = document.getElementById("productForm");
const productList = document.getElementById("productList");

let products = JSON.parse(
  localStorage.getItem("warungProducts") || "[]"
);

function saveProducts() {
  localStorage.setItem(
    "warungProducts",
    JSON.stringify(products)
  );
}

function renderProducts() {
  productList.innerHTML = "";

  products.forEach((product, index) => {
    const row = document.createElement("tr");

    [
      product.nama,
      product.barcode || "-",
      "Rp" + Number(product.beli).toLocaleString("id-ID"),
      "Rp" + Number(product.jual).toLocaleString("id-ID"),
      product.stok,
      product.expired || "-"
    ].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    const action = document.createElement("td");
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Hapus";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", () => {
      if (confirm("Yakin ingin menghapus produk ini?")) {
        products.splice(index, 1);
        saveProducts();
        renderProducts();
      }
    });

    action.appendChild(deleteButton);
    row.appendChild(action);

    productList.appendChild(row);
  });
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const barcode = document.getElementById("barcode").value.trim();
  const beli = Number(document.getElementById("beli").value);
  const jual = Number(document.getElementById("jual").value);
  const stok = Number(document.getElementById("stok").value);
  const expired = document.getElementById("expired").value;

  if (!nama || beli < 0 || jual < 0 || stok < 0 ||
      !Number.isFinite(beli) ||
      !Number.isFinite(jual) ||
      !Number.isFinite(stok)) {
    alert("Periksa kembali data produk!");
    return;
  }

  if (barcode && products.some(p => p.barcode === barcode)) {
    alert("Barcode sudah digunakan produk lain!");
    return;
  }

  products.push({
    nama,
    barcode,
    beli,
    jual,
    stok,
    expired
  });

  saveProducts();
  renderProducts();

  form.reset();

  alert("Produk berhasil disimpan!");
});

renderProducts();
