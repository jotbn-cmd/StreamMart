// Data produk
const produk = [
  {
    id: 1,
    nama: "Netflix Premium",
    kategori: "Streaming",
    harga: 35000,
    gambar: "🎬",
  },
  {
    id: 2,
    nama: "YouTube Premium",
    kategori: "Streaming",
    harga: 25000,
    gambar: "▶️",
  },
  {
    id: 3,
    nama: "Disney+ Premium",
    kategori: "Streaming",
    harga: 30000,
    gambar: "🏰",
  },
  {
    id: 4,
    nama: "Spotify Premium",
    kategori: "Musik",
    harga: 20000,
    gambar: "🎵",
  },
  {
    id: 5,
    nama: "Canva Pro",
    kategori: "Produktivitas",
    harga: 25000,
    gambar: "🎨",
  },
  {
    id: 6,
    nama: "ChatGPT Plus",
    kategori: "Produktivitas",
    harga: 50000,
    gambar: "🤖",
  },
  {
    id: 7,
    nama: "Microsoft 365",
    kategori: "Produktivitas",
    harga: 40000,
    gambar: "💻",
  },
  {
    id: 8,
    nama: "Apple Music",
    kategori: "Musik",
    harga: 22000,
    gambar: "🎧",
  },
];

// Keranjang belanja
let keranjang = [];

// Format harga
function rupiah(harga) {
  return "Rp" + harga.toLocaleString("id-ID");
}

// Menampilkan produk
function tampilkanProduk(data) {
  const daftar = document.getElementById("daftarProduk");

  daftar.innerHTML = "";

  data.forEach((item) => {
    daftar.innerHTML += `
            <div class="card">
                <div class="gambar">${item.gambar}</div>

                <h3>${item.nama}</h3>

                <p>${rupiah(item.harga)}</p>

                <button onclick="tambahKeranjang(${item.id})">
                    Tambah ke Keranjang
                </button>
            </div>
        `;
  });
}

// Filter produk
function filterProduk(kategori) {
  if (kategori === "Semua") {
    tampilkanProduk(produk);
  } else {
    const hasil = produk.filter((item) => item.kategori === kategori);

    tampilkanProduk(hasil);
  }
}

// Tambah produk ke keranjang
function tambahKeranjang(id) {
  const item = keranjang.find((p) => p.id === id);

  if (item) {
    item.jumlah++;
  } else {
    keranjang.push({
      id: id,
      jumlah: 1,
    });
  }

  updateKeranjang();
}

// Update keranjang
function updateKeranjang() {
  let jumlah = 0;

  keranjang.forEach((item) => {
    jumlah += item.jumlah;
  });

  document.getElementById("count").innerText = jumlah;

  let isi = "";
  let total = 0;

  keranjang.forEach((item) => {
    const p = produk.find((x) => x.id === item.id);
    const subtotal = p.harga * item.jumlah;

    total += subtotal;

    isi += `
            <div class="item-keranjang">
                ${p.nama} x ${item.jumlah}
                <br>
                ${rupiah(subtotal)}

                <button onclick="hapusProduk(${p.id})">
                    Hapus
                </button>
            </div>
        `;
  });

  document.getElementById("isiKeranjang").innerHTML =
    isi || "<p>Keranjang masih kosong.</p>";

  document.getElementById("total").innerText = rupiah(total);
}

// Hapus produk
function hapusProduk(id) {
  keranjang = keranjang.filter((item) => item.id !== id);

  updateKeranjang();
}

// Buka keranjang
function openCart() {
  updateKeranjang();

  document.getElementById("cartModal").style.display = "flex";
}

// Tutup keranjang
function closeCart() {
  document.getElementById("cartModal").style.display = "none";
}

// Checkout
function checkout() {
  if (keranjang.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  const nama = document.getElementById("nama").value;
  const wa = document.getElementById("wa").value;

  if (nama.trim() === "" || wa.trim() === "") {
    alert("Silakan isi nama dan nomor WhatsApp!");
    return;
  }

  let pesan = "PESANAN STREAMMART\n";
  pesan += "Nama: " + nama + "\n";
  pesan += "WhatsApp: " + wa + "\n\n";

  let total = 0;

  keranjang.forEach((item) => {
    const p = produk.find((x) => x.id === item.id);
    const subtotal = p.harga * item.jumlah;

    pesan += p.nama + " x " + item.jumlah + " = " + rupiah(subtotal) + "\n";

    total += subtotal;
  });

  pesan += "\nTotal: " + rupiah(total);
  pesan += "\n\nIni ringkasan pesanan demo.";

  alert(pesan);
}

// Jalankan saat website dibuka
tampilkanProduk(produk);
updateKeranjang();
