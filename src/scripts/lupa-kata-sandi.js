const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzoRRPAv5HrV3WKolYSpBlwzfrXbboOUGbI78zFW3t3rNo3HqWniRCTY0dD_1uG6-Uu_A/exec";

const form = document.getElementById("form-lupa-kata-sandi");
const status = document.getElementById("pesan-bantuan-status");
const submitButton = document.getElementById("tombol-kirim-bantuan");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  status.textContent = "";
  status.className = "login-message";

  if (APPS_SCRIPT_URL.startsWith("PASTE_")) {
    status.textContent = "Formulir belum aktif. URL Google Apps Script Web App belum dikonfigurasi.";
    status.classList.add("error");
    return;
  }

  if (form.elements.website.value) return;

  submitButton.disabled = true;
  submitButton.textContent = "Mengirim...";

  try {
    await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      body: new URLSearchParams(new FormData(form)),
    });
    form.reset();
    status.textContent = "Pesan berhasil dikirim. Pengembang akan menghubungi email Anda.";
  } catch (error) {
    status.textContent = "Pesan belum dapat dikirim. Coba lagi beberapa saat.";
    status.classList.add("error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Kirim pesan";
  }
});
