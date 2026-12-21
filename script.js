document.addEventListener("DOMContentLoaded", function () {
  const tanggal = document.getElementById("tanggal");

  if (tanggal) {
    tanggal.textContent = new Date().toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }
});
