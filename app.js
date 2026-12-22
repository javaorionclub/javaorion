// GANTI NOMOR WHATSAPP ADMIN JAVA ORION DI SINI (awali dengan 62)
const nomorWA = "6287767371119";
let mejaTerpilih = "";

function pilihMeja(el, kode, zona, kap, harga) {
  document.querySelectorAll('.spot').forEach(s => s.classList.remove('active'));
  el.classList.add('active');

  document.getElementById('d-kode').innerText = kode;
  document.getElementById('d-zona').innerText = zona;
  document.getElementById('d-kap').innerText = kap;
  document.getElementById('d-harga').innerText = harga;
  document.getElementById('d-status').innerText = "Tersedia (Siap Dipesan)";

  document.getElementById('form-rsvp-meja').style.display = 'block';
  mejaTerpilih = kode + " (" + zona + ") - Min. Charge " + harga;
}

function kirimMejaWA(e) {
  e.preventDefault();
  const nama = document.getElementById('rsvp-nama').value;
  const tgl = document.getElementById('rsvp-tgl').value;
  const pax = document.getElementById('rsvp-pax').value;
  const msg = "Halo Admin JAVA ORION, saya ingin reservasi meja:%0A%0A"
    + "*Nama:* " + nama + "%0A"
    + "*Posisi Denah:* " + mejaTerpilih + "%0A"
    + "*Tanggal:* " + tgl + "%0A"
    + "*Jumlah Tamu:* " + pax + " orang%0A%0A"
    + "Mohon konfirmasi ketersediaannya. Terima kasih.";
  window.open("https://wa.me" + nomorWA + "?text=" + msg, "_blank");
}

function pesanLangsung(layanan) {
  const msg = "Halo Admin JAVA ORION, saya tertarik dengan *" + layanan + "*. Mohon info ketersediaan dan detailnya.";
  window.open("https://wa.me" + nomorWA + "?text=" + msg, "_blank");
}
