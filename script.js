// 1. DATA PRODUK
const dataProduk = [
    { id: 1, nama: "Strap Phone Aesthetic", harga: 30000, foto: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/92/MTA-162110854/brd-44261_tali-handphone-aesthetic-lanyard-phone-strap-universal_full03-fba38888.jpg" },
    { id: 2, nama: "Strap Phone Premium", harga: 50000, foto: "https://ae-pic-a1.aliexpress-media.com/kf/S862f8df7a42541b6bec542fbe3167a62a.jpg" },
    { id: 3, nama: "Strap Phone Bead", harga: 45000, foto: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/bccfe81821394b60b8749691b93c9d45~tplv-aphluv4xwc-resize-webp:800:800.webp?dr=15584&t=555f072d&ps=933b5bde&shp=6ce186a1&shcp=e1be8f53&idc=my2&from=1826719393" },
    { id: 4, nama: "Strap Phone Custom", harga: 60000, foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6FmQZNp8aA_iVqylaOO5rtZjJv6QcA0hoYA&s" }
];

let keranjang = [];

// 2. FUNGSI MENAMPILKAN KATALOG
function muatKatalog() {
    const tempat = document.getElementById('display-produk');
    let konten = "";
    dataProduk.forEach(p => {
        konten += `
            <div class="card">
                <img src="${p.foto}">
                <h3>${p.nama}</h3>
                <p class="price">Rp ${p.harga.toLocaleString('id-ID')}</p>
                <button class="btn-buy" onclick="tambahKeKeranjang(${p.id})">Tambah Keranjang</button>
            </div>`;
    });
    if(tempat) tempat.innerHTML = konten;
}

// 3. FUNGSI TAMBAH KERANJANG
function tambahKeKeranjang(id) {
    const produk = dataProduk.find(p => p.id === id);
    keranjang.push(produk);
    
    // Update tampilan
    document.getElementById('cart-count').innerText = keranjang.length;
    renderListKeranjang();
    alert(produk.nama + " masuk keranjang! ✅");
}

function renderListKeranjang() {
    let diskon = 0;
let kodeKuponAktif = "";

// FUNGSI CEK KUPON
function pakaiKupon() {
    const input = document.getElementById('coupon-input').value.toUpperCase();
    const pesan = document.getElementById('coupon-message');
    
    // Contoh kupon: DISKON50 untuk 50% atau PROMO10 untuk potong 10rb
    if (input === "PROMO2026") {
        diskon = 10000; // Potongan Rp 10.000
        kodeKuponAktif = input;
        pesan.innerText = "Kupon Berhasil! Potongan Rp 10.000";
        pesan.style.color = "#2ecc71";
    } else if (input === "GLOBAL50") {
        // Diskon persentase (logika dihitung di render)
        kodeKuponAktif = input;
        pesan.innerText = "Kupon Berhasil! Diskon 50%";
        pesan.style.color = "#2ecc71";
    } else {
        diskon = 0;
        kodeKuponAktif = "";
        pesan.innerText = "Kupon tidak valid.";
        pesan.style.color = "#e74c3c";
    }
    renderListKeranjang();
}

// UPDATE FUNGSI RENDER (Ganti fungsi yang lama dengan ini)
function renderListKeranjang() {
    const listDiv = document.getElementById('cart-items-display');
    const totalDiv = document.getElementById('total-harga');
    const panel = document.getElementById('cart-panel');
    
    if (keranjang.length > 0) panel.style.display = "block";
    
    let subtotal = 0;
    let html = "";
    
    keranjang.forEach(item => {
        subtotal += item.harga;
        html += `<div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:5px;">
                    <span>${item.nama}</span>
                    <span>Rp ${item.harga.toLocaleString('id-ID')}</span>
                 </div>`;
    });

    // Hitung Diskon
    let totalPotongan = diskon;
    if (kodeKuponAktif === "GLOBAL50") totalPotongan = subtotal * 0.5;
    
    let totalAkhir = subtotal - totalPotongan;
    if (totalAkhir < 0) totalAkhir = 0;

    if (totalPotongan > 0) {
        html += `<div style="display:flex; justify-content:space-between; font-size:0.8rem; color: #e74c3c; margin-top: 10px; border-top: 1px dashed #ddd; padding-top: 5px;">
                    <span>Diskon (${kodeKuponAktif})</span>
                    <span>- Rp ${totalPotongan.toLocaleString('id-ID')}</span>
                 </div>`;
    }
    
    listDiv.innerHTML = html;
    totalDiv.innerText = "Rp " + totalAkhir.toLocaleString('id-ID');
}

// UPDATE FUNGSI KIRIM KE WA (Ganti agar menyertakan info kupon)
function kirimKeWA() {
    if(keranjang.length === 0) return alert("Keranjang masih kosong!");
    
    const noAdmin = "6285604287420";
    let pesan = "Halo Admin, saya mau pesan:%0A";
    
    keranjang.forEach(item => {
        pesan += `- ${item.nama} (Rp ${item.harga.toLocaleString('id-ID')})%0A`;
    });
    
    if (kodeKuponAktif !== "") {
        pesan += `%0AKode Kupon: ${kodeKuponAktif}`;
    }
    
    const totalHarga = document.getElementById('total-harga').innerText;
    pesan += `%0A%0ATotal Bayar: ${totalHarga}`;
    
    window.open(`https://wa.me/${noAdmin}?text=${pesan}`, '_blank');
}
    const listDiv = document.getElementById('cart-items-display');
    const totalDiv = document.getElementById('total-harga');
    const panel = document.getElementById('cart-panel');
    
    if (keranjang.length > 0) {
        panel.style.display = "block";
    }
    
    let total = 0;
    let html = "";
    
    keranjang.forEach(item => {
        total += item.harga;
        html += `<div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:5px;">
                    <span>${item.nama}</span>
                    <span>Rp ${item.harga.toLocaleString('id-ID')}</span>
                 </div>`;
    });
    
    listDiv.innerHTML = html;
    totalDiv.innerText = "Rp " + total.toLocaleString('id-ID');
}

// 4. FUNGSI WHATSAPP ADMIN
function kirimKeWA() {
    if(keranjang.length === 0) return alert("Keranjang masih kosong!");
    
    const noAdmin = "6285604287420"; // Nomor kamu sudah diupdate di sini
    let pesan = "Halo Admin, saya mau pesan:%0A";
    
    keranjang.forEach(item => {
        pesan += `- ${item.nama} (Rp ${item.harga.toLocaleString('id-ID')})%0A`;
    });
    
    const totalHarga = document.getElementById('total-harga').innerText;
    pesan += `%0ATotal: ${totalHarga}`;
    
    window.open(`https://wa.me/${noAdmin}?text=${pesan}`, '_blank');
}

// Slider Text Sederhana
function startSlider() {
    const teks = [
        { h: "DISKON HINGGA 50%", s: "Promo Terbatas Awal Tahun 2026" },
        { h: "STRAP HANDPHONE", s: "Garansi Resmi & Uang Kembali" }
    ];
    let idx = 0;
    setInterval(() => {
        idx = (idx + 1) % teks.length;
        if(document.getElementById('headline')) {
            document.getElementById('headline').innerText = teks[idx].h;
            document.getElementById('subline').innerText = teks[idx].s;
        }
    }, 4000);
}

// Jalankan fungsi saat web dibuka
document.addEventListener('DOMContentLoaded', () => {
    muatKatalog();
    startSlider();
});