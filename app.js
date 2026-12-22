// 1. URL WEB APP GOOGLE APPS SCRIPT JAVA ORION (SUDAH TERPASANG):
const API_URL = "https://script.google.com/macros/s/AKfycbzqAJLJ1jm08z2HEJhyVrCOZBr4LauQ-ys1BrY-jGkMBLurnrq8F6-79c71tENzEhCu/exec";

// 2. NOMOR WHATSAPP ADMIN JAVA ORION:
const nomorWA = "6287767371119";

let mejaTerpilih = "";
let kodeMejaAktif = "";

window.addEventListener("DOMContentLoaded", () => {
  const inputTgl = document.getElementById("rsvp-tgl");
  const hariIni = new Date().toISOString().split("T")[0];
  if (inputTgl) {
    inputTgl.value = hariIni;
    inputTgl.min = hariIni;
    inputTgl.addEventListener("change", () => muatStatusMeja(inputTgl.value));
  }
  muatStatusMeja(hariIni);
});

async function muatStatusMeja(tanggal) {
  resetTampilanDenah();
  if (!API_URL.startsWith("http")) return;

  try {
    const res = await fetch(API_URL + "?tanggal=" + tanggal);
    const data = await res.json();
    const daftarBooked = data.booked || [];

    document.querySelectorAll(".spot").forEach(spot => {
      const namaSpot = spot.childNodes[0].textContent.trim();
      if (daftarBooked.includes(namaSpot)) {
        spot.classList.add("booked");
        spot.style.background = "rgba(239, 68, 68, 0.2)";
        spot.style.borderColor = "#ef4444";
        spot.style.color = "#f87171";
        const span = spot.querySelector("span");
        if (span) span.innerText = "Booked";
      }
    });
  } catch (err) {
    console.log("Menunggu koneksi database...");
  }
}

function resetTampilanDenah() {
  document.querySelectorAll(".spot").forEach(spot => {
    spot.classList.remove("booked", "active");
    spot.style.background = "";
    spot.style.borderColor = "";
    spot.style.color = "";
    const span = spot.querySelector("span");
    if (span) {
      const teks = spot.childNodes[0].textContent.trim();
      span.innerText = teks.startsWith("TB") ? "Meja" : "Sofa";
    }
  });
}

function pilihMeja(el, kode, zona, kap, harga) {
  document.querySelectorAll(".spot").forEach(s => s.classList.remove("active"));
  const isBooked = el.classList.contains("booked");
  if (!isBooked) el.classList.add("active");

  document.getElementById("d-kode").innerText = kode;
  document.getElementById("d-zona").innerText = zona;
  document.getElementById("d-kap").innerText = kap;
  document.getElementById("d-harga").innerText = harga;

  const statusEl = document.getElementById("d-status");
  const formEl = document.getElementById("form-rsvp-meja");

  if (isBooked) {
    statusEl.innerText = "Sudah Di-Keep Tamu Lain pada Tanggal Ini";
    statusEl.style.color = "#f87171";
    formEl.style.display = "none";
  } else {
    statusEl.innerText = "Tersedia (Otomatis Keep Saat Dipesan)";
    statusEl.style.color = "#4ade80";
    formEl.style.display = "block";
    kodeMejaAktif = el.childNodes[0].textContent.trim();
    mejaTerpilih = kode + " (" + zona + ") - Min. Charge " + harga;
  }
}

async function kirimMejaWA(e) {
  e.preventDefault();
  const nama = document.getElementById("rsvp-nama").value;
  const tgl = document.getElementById("rsvp-tgl").value;
  const pax = document.getElementById("rsvp-pax").value;
  const btn = e.target.querySelector("button");

  btn.innerText = "Memproses Keep Otomatis...";
  btn.disabled = true;

  if (API_URL.startsWith("http")) {
    try {
      await fetch(API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tanggal: tgl, meja: kodeMejaAktif, nama: nama, pax: pax })
      });
    } catch (err) {}
  }

  await muatStatusMeja(tgl);
  btn.innerText = "Konfirmasi Reservasi via WA";
  btn.disabled = false;

  const pesan = "Halo Admin JAVA ORION, saya telah melakukan KEEP MEJA via Website:%0A%0A"
    + "*Nama:* " + encodeURIComponent(nama) + "%0A"
    + "*Posisi:* " + encodeURIComponent(mejaTerpilih) + "%0A"
    + "*Tanggal:* " + encodeURIComponent(tgl) + "%0A"
    + "*Jumlah Tamu:* " + encodeURIComponent(pax) + " orang%0A%0A"
    + "Mohon konfirmasinya. Terima kasih.";

  const domainWA = "https://whatsapp.com";
  window.open(domainWA + nomorWA + "&text=" + pesan, "_blank");
}

function pesanLangsung(layanan) {
  const pesan = "Halo Admin JAVA ORION, saya ingin reservasi / pre-order: *" + encodeURIComponent(layanan) + "*. Mohon infonya.";
  const domainWA = "https://whatsapp.com";
  window.open(domainWA + nomorWA + "&text=" + pesan, "_blank");
}
