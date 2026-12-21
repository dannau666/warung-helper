
const STORAGE_PRODUCTS = "warungProducts";
const STORAGE_TRANSACTIONS = "warungTransactions";

let products = JSON.parse(
  localStorage.getItem(STORAGE_PRODUCTS) || "[]"
);

let cart = [];

const searchInput = document.getElementById("searchProduct");
const results = document.getElementById("searchResults");
const cartList = document.getElementById("cartList");
const paymentInput = document.getElementById("payment");

function rupiah(value) {
  return "Rp" + Number(value).toLocaleString("id-ID");
}

function totalBelanja() {
  return cart.reduce(
    (sum, item) => sum + item.jual * item.qty, 0
  );
}

function renderResults(keyword) {
  results.innerHTML = "";

  if (!keyword.trim()) return;

  const found = products.filter(p =>
    p.nama.toLowerCase().includes(keyword.toLowerCase()) ||
    (p.barcode && p.barcode.includes(keyword))
  );

  if (found.length === 0) {
    results.textContent = "Produk tidak ditemukan.";
    return;
  }

  found.forEach(product => {
    const button = document.createElement("button");

    button.className = "primary";
    button.style.margin = "5px";
    button.textContent =
      product.nama + " - " + rupiah(product.jual) +
      " (Stok: " + product.stok + ")";

    button.addEventListener("click", () => {
      addToCart(product);
    });

    results.appendChild(button);
  });
}

function addToCart(product) {
  const existing = cart.find(item => item.nama === product.nama);

  const qty = existing ? existing.qty : 0;

  if (qty >= Number(product.stok)) {
    alert("Stok produk tidak mencukupi!");
    return;
  }

  if (existing) {
    existing.qty++;
  } else {
    cart.push({
  nama: product.nama,
  barcode: product.barcode,
  beli: Number(product.beli) || 0,
  jual: Number(product.jual),
  qty: 1
});
  }

  renderCart();
}

function renderCart() {
  cartList.innerHTML = "";

  cart.forEach((item, index) => {
    const row = document.createElement("tr");

    const name = document.createElement("td");
    name.textContent = item.nama;

    const price = document.createElement("td");
    price.textContent = rupiah(item.jual);

    const quantity = document.createElement("td");
    quantity.textContent = item.qty;

    const subtotal = document.createElement("td");
    subtotal.textContent = rupiah(item.jual * item.qty);

    const action = document.createElement("td");
    const remove = document.createElement("button");

    remove.className = "danger";
    remove.textContent = "Hapus";

    remove.addEventListener("click", () => {
      cart.splice(index, 1);
      renderCart();
    });

    action.appendChild(remove);

    row.append(name, price, quantity, subtotal, action);
    cartList.appendChild(row);
  });

  document.getElementById("total").textContent =
    rupiah(totalBelanja());

  updateChange();
}

function updateChange() {
  const paid = Number(paymentInput.value) || 0;
  const change = paid - totalBelanja();

  document.getElementById("change").textContent =
    rupiah(Math.max(0, change));
}

searchInput.addEventListener("input", () => {
  renderResults(searchInput.value);
});

paymentInput.addEventListener("input", updateChange);

document.getElementById("checkout").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  const total = totalBelanja();
  const paid = Number(paymentInput.value);

  if (!Number.isFinite(paid) || paid < total) {
    alert("Uang pembayaran belum mencukupi!");
    return;
  }

  // Periksa ulang stok sebelum transaksi
  for (const item of cart) {
    const product = products.find(p =>
      p.nama === item.nama &&
      p.barcode === item.barcode
    );

    if (!product || Number(product.stok) < item.qty) {
      alert("Stok " + item.nama + " tidak mencukupi!");
      return;
    }
  }

  const transactions = JSON.parse(
    localStorage.getItem(STORAGE_TRANSACTIONS) || "[]"
  );

  // Kurangi stok
  cart.forEach(item => {
    const product = products.find(p =>
      p.nama === item.nama &&
      p.barcode === item.barcode
    );

    product.stok = Number(product.stok) - item.qty;
  });

  // Simpan transaksi
  const transaction = {
    id: "TRX-" + Date.now(),
    tanggal: new Date().toISOString(),
    items: cart.map(item => ({ ...item })),
    total: total,
    dibayar: paid,
    kembalian: paid - total,
    status: "Lunas"
  };

  transactions.push(transaction);

  localStorage.setItem(
    STORAGE_PRODUCTS,
    JSON.stringify(products)
  );

  localStorage.setItem(
    STORAGE_TRANSACTIONS,
    JSON.stringify(transactions)
  );

  alert(
    "Transaksi berhasil!\n" +
    "Total: " + rupiah(total) + "\n" +
    "Kembalian: " + rupiah(paid - total)
  );

  cart = [];
  paymentInput.value = "";
  searchInput.value = "";
  results.innerHTML = "";

  renderCart();
});

renderCart();
