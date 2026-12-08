# CertiChain – Aplikasi Verifikasi Sertifikat Digital

## 1. Deskripsi Proyek
CertiChain merupakan aplikasi berbasis blockchain yang digunakan untuk melakukan pencatatan dan verifikasi sertifikat digital. Aplikasi ini memanfaatkan teknologi Smart Contract pada jaringan Ethereum Sepolia dan IPFS untuk menyimpan dokumen sertifikat secara terdesentralisasi.

## 2. Tujuan
- Mencatat data sertifikat ke dalam blockchain.
- Mempermudah proses verifikasi keaslian sertifikat.
- Menyimpan dokumen sertifikat menggunakan IPFS.
- Menerapkan transparansi dan keamanan data melalui teknologi blockchain.

## 3. Teknologi yang Digunakan
- Solidity – pembuatan Smart Contract.
- Remix IDE – kompilasi dan deployment Smart Contract.
- Ethereum Sepolia – jaringan blockchain pengujian.
- MetaMask – koneksi wallet.
- Ethers.js – komunikasi frontend dengan Smart Contract.
- HTML, CSS, JavaScript – pengembangan frontend.
- Pinata IPFS – penyimpanan dokumen sertifikat.

## 4. Struktur Folder
```text
CertiChain/
├── contracts/
│   └── CertiChain.sol
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── docs/
│   └── screenshot/
└── README.md
```

## 5. Fitur Aplikasi
- Menghubungkan aplikasi dengan MetaMask.
- Melihat jumlah sertifikat yang terdaftar.
- Mendaftarkan sertifikat digital.
- Melakukan verifikasi sertifikat berdasarkan ID.
- Menampilkan informasi sertifikat.
- Mencabut status sertifikat melalui Smart Contract.

## 6. Jaringan dan Smart Contract
- Jaringan: Ethereum Sepolia
- Smart Contract Address: `0xcadeDBB00517a0A34d2e38AF08b2C5ee391Cd0b8`
- IPFS: Pinata

## 7. Cara Menjalankan Aplikasi
1. Buka folder proyek CertiChain.
2. Buka folder frontend menggunakan Visual Studio Code.
3. Jalankan file `index.html` menggunakan Live Server.
4. Pastikan MetaMask terpasang pada browser.
5. Hubungkan MetaMask ke jaringan Ethereum Sepolia.
6. Klik tombol Connect Wallet pada aplikasi.
7. Gunakan fitur pendaftaran dan verifikasi sertifikat.

## 8. Catatan
Proyek ini dibuat untuk memenuhi tugas Ujian Akhir Semester mata kuliah Pengembangan Aplikasi Terdesentralisasi (DApp). Aplikasi masih menggunakan jaringan testnet Ethereum Sepolia dan ditujukan untuk keperluan pembelajaran serta pengujian.