// Fungsi untuk mengatur perpindahan halaman (View State)
function navigateTo(pageId) {
    // Sembunyikan semua elemen yang memiliki class 'page'
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Tampilkan elemen target yang di-request berdasarkan ID-nya
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// Fungsi ketika form registrasi disubmit
function handleRegister(event) {
    event.preventDefault(); // Mencegah browser reload halaman otomatis saat submit
    
    // Mengambil value input nama
    const username = document.getElementById('username').value;
    
    // Tampilkan notifikasi selamat datang
    alert('Registrasi berhasil! Selamat datang, ' + username);
    
    // Alihkan tampilan ke halaman konten isi gunung
    navigateTo('content');
    
    // Reset form agar inputan kembali kosong jika diakses lagi nanti
    document.getElementById('regForm').reset();
}