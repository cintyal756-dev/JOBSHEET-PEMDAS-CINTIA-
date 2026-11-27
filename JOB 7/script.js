// Data keranjang belanja
let keranjang = [];

// Ambil elemen dari HTML
const tombolTambah = document.querySelectorAll('.tambah-keranjang');
const ikonKeranjang = document.getElementById('cart-btn');
const modalKeranjang = document.getElementById('modal-keranjang');
const daftarKeranjang = document.getElementById('daftar-keranjang');
const totalHargaEl = document.getElementById('total-harga');
const jumlahKeranjangEl = document.getElementById('jumlah-keranjang');
const tombolTutup = document.getElementById('tutup-modal');

// Tambahkan produk ke keranjang
tombolTambah.forEach((tombol, indeks) => {
    tombol.addEventListener('click', () => {
        const kartu = tombol.parentElement;
        const namaProduk = kartu.querySelector('h3').textContent;
        const hargaProduk = kartu.querySelector('.harga').textContent;
        
        // Ubah format harga ke angka
        const hargaAngka = parseInt(hargaProduk.replace(/[^0-9]/g, ''));

        // Tambah ke array keranjang
        keranjang.push({
            nama: namaProduk,
            harga: hargaAngka
        });

        perbaruiKeranjang();
        alert(`${namaProduk} berhasil ditambahkan ke keranjang! ✅`);
    });
});

// Perbarui tampilan keranjang
function perbaruiKeranjang() {
    // Kosongkan daftar lama
    daftarKeranjang.innerHTML = '';

    // Hitung total harga
    let total = 0;
    keranjang.forEach((item) => {
        total += item.harga;
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.nama}</span>
            <span>Rp ${item.harga.toLocaleString('id-ID')}</span>
        `;
        daftarKeranjang.appendChild(li);
    });

    // Tampilkan total
    totalHargaEl.textContent = total.toLocaleString('id-ID');
    
    // Tampilkan jumlah item
    jumlahKeranjangEl.textContent = keranjang.length;
}

// Buka keranjang
ikonKeranjang.addEventListener('click', (e) => {
    e.preventDefault();
    modalKeranjang.classList.remove('tersembunyi');
});

// Tutup keranjang
tombolTutup.addEventListener('click', () => {
    modalKeranjang.classList.add('tersembunyi');
});

// Tutup jika klik di luar kotak
window.addEventListener('click', (e) => {
    if (e.target === modalKeranjang) {
        modalKeranjang.classList.add('tersembunyi');
    }
});