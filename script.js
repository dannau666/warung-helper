
// WARUNG HELPER - JavaScript

document.addEventListener("DOMContentLoaded", function () {

  // Menampilkan tanggal hari ini
  const welcome = document.querySelector(".welcome");

  const dateElement = document.createElement("p");
  dateElement.style.marginTop = "12px";
  dateElement.style.color = "#15803d";

  const today = new Date();

  dateElement.textContent = "📅 " + today.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  welcome.appendChild(dateElement);

  // Notifikasi ketika menu diklik
  const buttons = document.querySelectorAll(".menu button");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {

      const menuName = button.textContent.trim();

      alert(
        "Kamu memilih menu: " + menuName +
        "\n\nFitur ini akan kita bangun pada tahap berikutnya."
      );

    });
  });

  console.log("WARUNG HELPER berhasil dijalankan!");

});
