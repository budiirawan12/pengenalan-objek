// Mengambil elemen-elemen dari HTML
const inputGambar = document.getElementById('input-gambar');
const gambarPreview = document.getElementById('gambar-preview');
const hasilPrediksi = document.getElementById('hasil-prediksi');

// Fungsi utama yang akan dijalankan
async function jalankan() {
    // Memuat model AI yang sudah dilatih sebelumnya (MobileNet)
    console.log('Memuat model...');
    const model = await mobilenet.load();
    console.log('Model berhasil dimuat.');

    // Menambahkan event listener untuk input file
    inputGambar.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            // Menampilkan gambar yang dipilih oleh pengguna
            const reader = new FileReader();
            
            // PERUBAHAN DIMULAI DI SINI:
            // Kita pindahkan logika analisis ke dalam event 'onload' dari gambar itu sendiri.
            // Ini memastikan kita hanya menganalisis setelah gambar benar-benar termuat di halaman.
            reader.onload = (e) => {
                gambarPreview.src = e.target.result;
                gambarPreview.classList.remove('hidden');

                // Tambahkan event listener ke gambar. Ini akan berjalan SETELAH gambar.src selesai dimuat.
                gambarPreview.onload = async () => {
                    // Menampilkan status loading
                    hasilPrediksi.innerHTML = '<p>Menganalisis gambar...</p>';

                    // Melakukan klasifikasi gambar menggunakan model AI
                    const prediksi = await model.classify(gambarPreview);
                    console.log(prediksi);

                    // Menampilkan hasil prediksi teratas
                    if (prediksi && prediksi.length > 0) {
                        const hasilTeratas = prediksi[0];
                        const namaObjek = hasilTeratas.className.split(',')[0]; // Ambil nama pertama
                        const probabilitas = Math.round(hasilTeratas.probability * 100);
                        hasilPrediksi.innerHTML = `<p>Saya ${probabilitas}% yakin ini adalah: <strong>${namaObjek}</strong></p>`;
                    } else {
                        hasilPrediksi.innerHTML = '<p>Tidak dapat mengenali gambar.</p>';
                    }
                }
            };
            
            reader.readAsDataURL(file);
        }
    });
}

// Panggil fungsi utama untuk memulai semuanya
jalankan();