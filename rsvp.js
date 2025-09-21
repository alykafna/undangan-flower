function toggleForm() {
  document.getElementById("rsvp-form").classList.toggle("hidden");
}

function submitRSVP(event) {
  event.preventDefault();

  // Ambil data form
  const nama = document.getElementById("nama").value;
  const telepon = document.getElementById("telepon").value;
  const grup = document.getElementById("grup").value;
  const kehadiran = document.getElementById("kehadiran").value;
  const komentar = document.getElementById("komentar").value;

  // Buat elemen baru untuk daftar ucapan
  const div = document.createElement("div");
  div.classList.add("ucapan");
  div.innerHTML = `
    <p><strong>Nama:</strong> ${nama}</p>
    <p><strong>Telepon:</strong> ${telepon}</p>
    <p><strong>Grup:</strong> ${grup}</p>
    <p><strong>Kehadiran:</strong> ${kehadiran}</p>
    <p><strong>Komentar:</strong> ${komentar}</p>
  `;

  // Tambahkan ke daftar
  document.getElementById("rsvp-list").appendChild(div);

  // Reset form
  document.querySelector("form").reset();
  document.getElementById("rsvp-form").classList.add("hidden");
}
