
// =====================================
// 1. DATA PRODUK
// =====================================

const produk = [
    {
        id: 1,
        nama: "Basic Oversized T-Shirt",
        kategori: "baju",
        harga: 85000,
        gambar: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
        deskripsi: "Kaos oversized dengan bahan cotton berkualitas. Cocok untuk gaya casual sehari-hari."
    },
    {
        id: 2,
        nama: "Premium Hoodie",
        kategori: "baju",
        harga: 175000,
        gambar: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600",
        deskripsi: "Hoodie nyaman dengan desain modern dan bahan lembut."
    },
    {
        id: 3,
        nama: "Classic Jeans",
        kategori: "celana",
        harga: 150000,
        gambar: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600",
        deskripsi: "Celana jeans dengan potongan modern yang mudah dipadukan."
    },
    {
        id: 4,
        nama: "Urban Sneakers",
        kategori: "sepatu",
        harga: 250000,
        gambar: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
        deskripsi: "Sneakers stylish dan nyaman untuk menemani aktivitas."
    },
    {
        id: 5,
        nama: "Casual Jacket",
        kategori: "baju",
        harga: 200000,
        gambar: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600",
        deskripsi: "Jaket casual dengan tampilan minimalis dan modern."
    },
    {
        id: 6,
        nama: "Classic Baseball Cap",
        kategori: "aksesoris",
        harga: 65000,
        gambar: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600",
        deskripsi: "Topi baseball untuk melengkapi penampilan casual."
    },
    {
        id: 7,
        nama: "Minimalist Tote Bag",
        kategori: "aksesoris",
        harga: 55000,
        gambar: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600",
        deskripsi: "Tas simpel yang cocok digunakan untuk kegiatan sehari-hari."
    },
    {
        id: 8,
        nama: "Classic Wrist Watch",
        kategori: "aksesoris",
        harga: 185000,
        gambar: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
        deskripsi: "Jam tangan dengan desain elegan dan minimalis."
    }
];


// =====================================
// 2. PENGATURAN TOKO
// =====================================

// GANTI NOMOR INI DENGAN NOMOR WHATSAPP PENJUAL
// Gunakan kode negara 62, tanpa tanda + atau angka 0 di depan.

const nomorWhatsApp = "6282294383939";


// =====================================
// 3. DATA KERANJANG
// =====================================

// Mengambil data keranjang dari localStorage.
// Jika belum ada data, gunakan array kosong.

let keranjang = JSON.parse(
    localStorage.getItem("keranjang")
) || [];


// =====================================
// 4. FORMAT RUPIAH
// =====================================

function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(angka);
}


// =====================================
// 5. MENAMPILKAN PRODUK
// =====================================

function tampilkanProduk(data) {

    const productList = document.getElementById("product-list");

    // Kosongkan tampilan sebelumnya.
    productList.innerHTML = "";

    // Jika produk tidak ditemukan.
    if (data.length === 0) {
        productList.innerHTML = `
            <p class="no-product">
                Produk tidak ditemukan.
            </p>
        `;
        return;
    }

    // Tampilkan setiap produk.
    data.forEach(function(item) {

        productList.innerHTML += `
            <div class="product-card">

                <div class="product-image">
                    <img
                        src="${item.gambar}"
                        alt="${item.nama}"
                        loading="lazy"
                    >
                </div>

                <div class="product-info">

                    <span class="product-category">
                        ${item.kategori}
                    </span>

                    <h3>${item.nama}</h3>

                    <p class="product-price">
                        ${formatRupiah(item.harga)}
                    </p>

                    <div class="product-actions">

                        <button
                            class="detail-button"
                            onclick="lihatDetail(${item.id})"
                        >
                            Detail
                        </button>

                        <button
                            class="add-button"
                            onclick="tambahKeranjang(${item.id})"
                        >
                            + Keranjang
                        </button>

                    </div>

                </div>
            </div>
        `;
    });
}


// =====================================
// 6. PENCARIAN PRODUK
// =====================================

function cariProduk() {

    const keyword = document
        .getElementById("search-input")
        .value.toLowerCase();

    const kategori = document
        .getElementById("category-filter")
        .value;

    // Filter produk berdasarkan nama.
    const hasil = produk.filter(function(item) {

        const cocokNama = item.nama
            .toLowerCase()
            .includes(keyword);

        const cocokKategori =
            kategori === "all" ||
            item.kategori === kategori;

        return cocokNama && cocokKategori;
    });

    tampilkanProduk(hasil);
}


// Jalankan pencarian ketika pengguna mengetik.
document
    .getElementById("search-input")
    .addEventListener("input", cariProduk);


// Jalankan filter ketika kategori berubah.
document
    .getElementById("category-filter")
    .addEventListener("change", cariProduk);


// =====================================
// 7. MENAMBAHKAN PRODUK KE KERANJANG
// =====================================

function tambahKeranjang(id) {

    // Cari produk berdasarkan ID.
    const item = produk.find(function(p) {
        return p.id === id;
    });

    if (!item) {
        return;
    }

    // Periksa apakah produk sudah ada di keranjang.
    const sudahAda = keranjang.find(function(p) {
        return p.id === id;
    });

    if (sudahAda) {

        // Jika sudah ada, tambahkan jumlahnya.
        sudahAda.jumlah++;

    } else {

        // Jika belum ada, masukkan produk baru.
        keranjang.push({
            id: item.id,
            nama: item.nama,
            harga: item.harga,
            gambar: item.gambar,
            jumlah: 1
        });

    }

    simpanKeranjang();
    tampilkanKeranjang();

    alert(item.nama + " berhasil ditambahkan!");
}


// =====================================
// 8. MENYIMPAN KERANJANG
// =====================================

function simpanKeranjang() {

    localStorage.setItem(
        "keranjang",
        JSON.stringify(keranjang)
    );

}


// =====================================
// 9. MENAMPILKAN KERANJANG
// =====================================

function tampilkanKeranjang() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let total = 0;
    let jumlahBarang = 0;

    // Jika keranjang kosong.
    if (keranjang.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Keranjang masih kosong 🛒
            </p>
        `;

    }

    // Tampilkan setiap barang.
    keranjang.forEach(function(item) {

        const subtotal = item.harga * item.jumlah;

        total += subtotal;
        jumlahBarang += item.jumlah;

        cartItems.innerHTML += `
            <div class="cart-item">

                <img
                    src="${item.gambar}"
                    alt="${item.nama}"
                >

                <div class="cart-item-info">

                    <h4>${item.nama}</h4>

                    <p>${formatRupiah(item.harga)}</p>

                    <div class="quantity-control">

                        <button onclick="ubahJumlah(${item.id}, -1)">
                            -
                        </button>

                        <span>${item.jumlah}</span>

                        <button onclick="ubahJumlah(${item.id}, 1)">
                            +
                        </button>

                    </div>

                    <button
                        class="remove-button"
                        onclick="hapusProduk(${item.id})"
                    >
                        Hapus produk
                    </button>

                </div>

            </div>
        `;

    });

    // Tampilkan jumlah dan total harga.
    cartCount.textContent = jumlahBarang;

    cartTotal.textContent = formatRupiah(total);

}


// =====================================
// 10. MENGUBAH JUMLAH BARANG
// =====================================

function ubahJumlah(id, perubahan) {

    const item = keranjang.find(function(p) {
        return p.id === id;
    });

    if (!item) {
        return;
    }

    item.jumlah += perubahan;

    // Jika jumlah barang 0, hapus dari keranjang.
    if (item.jumlah <= 0) {

        hapusProduk(id);

    } else {

        simpanKeranjang();
        tampilkanKeranjang();

    }

}


// =====================================
// 11. MENGHAPUS PRODUK
// =====================================

function hapusProduk(id) {

    keranjang = keranjang.filter(function(item) {
        return item.id !== id;
    });

    simpanKeranjang();
    tampilkanKeranjang();

}


// =====================================
// 12. MEMBUKA DAN MENUTUP KERANJANG
// =====================================

function toggleCart() {

    document
        .getElementById("cart-sidebar")
        .classList.toggle("active");

    document
        .getElementById("overlay")
        .classList.toggle("active");

}


// =====================================
// 13. DETAIL PRODUK
// =====================================

function lihatDetail(id) {

    const item = produk.find(function(p) {
        return p.id === id;
    });

    if (!item) {
        return;
    }

    const detailContent = document.getElementById("detail-content");

    detailContent.innerHTML = `
        <div class="detail-content">

            <img
                src="${item.gambar}"
                class="detail-image"
                alt="${item.nama}"
            >

            <span class="product-category">
                ${item.kategori}
            </span>

            <h2>${item.nama}</h2>

            <strong>${formatRupiah(item.harga)}</strong>

            <p>${item.deskripsi}</p>

            <button
                class="checkout-button"
                onclick="tambahKeranjang(${item.id})"
            >
                Tambahkan ke Keranjang
            </button>

        </div>
    `;

    document
        .getElementById("detail-modal")
        .classList.add("active");

}


function closeDetail() {

    document
        .getElementById("detail-modal")
        .classList.remove("active");

}


// =====================================
// 14. MEMBUKA FORM CHECKOUT
// =====================================

function openCheckout() {

    // Periksa apakah keranjang kosong.
    if (keranjang.length === 0) {

        alert("Keranjang belanja masih kosong!");

        return;
    }

    // Tutup sidebar keranjang.
    document
        .getElementById("cart-sidebar")
        .classList.remove("active");

    document
        .getElementById("overlay")
        .classList.remove("active");

    // Tampilkan form checkout.
    document
        .getElementById("checkout-modal")
        .classList.add("active");

}


// =====================================
// 15. MENUTUP CHECKOUT
// =====================================

function closeCheckout() {

    document
        .getElementById("checkout-modal")
        .classList.remove("active");

}


// =====================================
// 16. PROSES CHECKOUT WHATSAPP
// =====================================

document
    .getElementById("checkout-form")
    .addEventListener("submit", function(event) {

        // Mencegah halaman melakukan refresh.
        event.preventDefault();

        if (keranjang.length === 0) {
            alert("Keranjang masih kosong!");
            return;
        }

        // Ambil data pembeli.
        const nama = document
            .getElementById("customer-name")
            .value.trim();

        const telepon = document
            .getElementById("customer-phone")
            .value.trim();

        const alamat = document
            .getElementById("customer-address")
            .value.trim();

        const catatan = document
            .getElementById("customer-note")
            .value.trim();

        // Validasi data pembeli.
        if (!nama || !telepon || !alamat) {

            alert("Mohon lengkapi data pembeli!");

            return;
        }

        // Hitung total belanja.
        let total = 0;

        let daftarPesanan = "";

        keranjang.forEach(function(item, index) {

            const subtotal = item.harga * item.jumlah;

            total += subtotal;

            daftarPesanan +=
                `${index + 1}. ${item.nama}\n` +
                `   Jumlah: ${item.jumlah}\n` +
                `   Harga: ${formatRupiah(subtotal)}\n\n`;

        });

        // Buat pesan WhatsApp.
        const pesan = `
*HALO NILA STORE!*
Saya ingin memesan produk berikut.

*DATA PEMBELI*
Nama: ${nama}
Nomor HP: ${telepon}
Alamat: ${alamat}

*DAFTAR PESANAN*
${daftarPesanan}
*TOTAL BELANJA: ${formatRupiah(total)}*

*CATATAN*
${catatan || "-"}

Mohon konfirmasi pesanan saya.
Terima kasih!
        `;

        // Ubah pesan menjadi format URL.
        const pesanEncoded = encodeURIComponent(pesan);

        // Buat link WhatsApp.
        const linkWhatsApp =
            `https://wa.me/${nomorWhatsApp}?text=${pesanEncoded}`;

        // Buka WhatsApp di tab baru.
        window.open(linkWhatsApp, "_blank");

        // Kosongkan keranjang setelah membuka WhatsApp.
        // Pembeli tetap harus mengirim pesan secara manual.
        keranjang = [];

        simpanKeranjang();
        tampilkanKeranjang();

        // Reset formulir.
        document.getElementById("checkout-form").reset();

        closeCheckout();

        alert(
            "Pesanan disiapkan! Silakan kirim pesan melalui WhatsApp."
        );

    });


// =====================================
// 17. MENJALANKAN WEBSITE
// =====================================

// Tampilkan produk ketika halaman pertama kali dibuka.
tampilkanProduk(produk);

// Tampilkan keranjang yang tersimpan.
tampilkanKeranjang();
