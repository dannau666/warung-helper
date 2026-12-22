
const STORAGE_TRANSACTIONS = "warungTransactions";

function rupiah(value) {
  return "Rp" + Number(value || 0).toLocaleString("id-ID");
}

function getTransactions() {
  try {
    return JSON.parse(
      localStorage.getItem(STORAGE_TRANSACTIONS) || "[]"
    );
  } catch {
    return [];
  }
}

function localDate(value) {
  const date = new Date(value);

  if (isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function renderReport() {
  const start = document.getElementById("startDate").value;
  const end = document.getElementById("endDate").value;

  const transactions = getTransactions();
  // Ambil biaya operasional
let expenses = [];

try {
  expenses = JSON.parse(
    localStorage.getItem("warungExpenses") || "[]"
  );
} catch {
  expenses = [];
}

// Filter biaya berdasarkan tanggal laporan
const filteredExpenses = expenses.filter(item => {
  if (start && item.tanggal < start) return false;
  if (end && item.tanggal > end) return false;
  return true;
});

const totalExpenses = filteredExpenses.reduce(
  (sum, item) => sum + Number(item.jumlah || 0),
  0
);

  const filtered = transactions.filter(transaction => {
    const date = localDate(transaction.tanggal);

    if (!date) return false;
    if (start && date < start) return false;
    if (end && date > end) return false;

    return true;
  });

  let revenue = 0;
  let profit = 0;
  let profitTransactions = 0;

  const list = document.getElementById("transactionList");
  list.innerHTML = "";

  filtered.forEach(transaction => {
    const items = Array.isArray(transaction.items)
      ? transaction.items
      : [];

    const hasPurchasePrices = items.length > 0 &&
      items.every(item =>
        Number.isFinite(Number(item.beli))
      );

    const transactionProfit = hasPurchasePrices
      ? items.reduce((sum, item) => {
          return sum +
            (Number(item.jual) - Number(item.beli)) *
            Number(item.qty);
        }, 0)
      : null;

    revenue += Number(transaction.total) || 0;

    if (transactionProfit !== null) {
      profit += transactionProfit;
      profitTransactions++;
    }

    const row = document.createElement("tr");

    const values = [
      new Date(transaction.tanggal).toLocaleString("id-ID"),
      transaction.id || "-",
      items.map(item => `${item.nama} (${item.qty})`).join(", "),
      rupiah(transaction.total),
      rupiah(transaction.dibayar),
      rupiah(transaction.kembalian),
      transactionProfit === null
        ? "Tidak tersedia"
        : rupiah(transactionProfit)
    ];

    values.forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    list.appendChild(row);
  });

  document.getElementById("revenue").textContent =
    rupiah(revenue);

  document.getElementById("transactionCount").textContent =
    filtered.length;

  document.getElementById("profit").textContent =
    profitTransactions > 0 ? rupiah(profit) : "Belum tersedia";

  document.getElementById("profitNote").textContent =
    `${profitTransactions} dari ${filtered.length} transaksi memiliki data harga beli. Transaksi lama mungkin belum memiliki data tersebut.`;
  document.getElementById("totalExpenses").textContent =
  rupiah(totalExpenses);

document.getElementById("netProfit").textContent =
  profitTransactions > 0
    ? rupiah(profit - totalExpenses)
    : "Belum tersedia";

  if (filtered.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 7;
    cell.textContent = "Belum ada transaksi pada periode ini.";

    row.appendChild(cell);
    list.appendChild(row);
  }
}

function resetFilter() {
  document.getElementById("startDate").value = "";
  document.getElementById("endDate").value = "";
  renderReport();
}

renderReport();
