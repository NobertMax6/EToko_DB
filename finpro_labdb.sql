-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 18 Des 2025 pada 04.43
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `finpro_labdb`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `admin`
--

CREATE TABLE `admin` (
  `ID_Admin` varchar(7) NOT NULL,
  `Nama_Admin` varchar(100) DEFAULT NULL,
  `Email` varchar(100) DEFAULT NULL,
  `Password` varchar(255) DEFAULT NULL,
  `Role_Admin` varchar(50) DEFAULT NULL CHECK (`ID_Admin` regexp '^AD[0-9]{3}$')
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `admin`
--

INSERT INTO `admin` (`ID_Admin`, `Nama_Admin`, `Email`, `Password`, `Role_Admin`) VALUES
('AD001', 'Budi Santoso', 'budi@toko.com', 'aku_kaya', 'Super Admin'),
('AD002', 'Siti Aulia', 'admin2@fashionku.id', '$2y$10$dummyhashfortestingonly', 'Admin'),
('AD003', 'Rizky Pratama', 'admin3@fashionku.id', '$2y$10$dummyhashfortestingonly', 'Admin'),
('AD004', 'Dewi Lestari', 'admin4@fashionku.id', '$2y$10$dummyhashfortestingonly', 'Admin'),
('AD005', 'Andi Wijaya', 'admin5@fashionku.id', '$2y$10$dummyhashfortestingonly', 'Admin'),
('AD006', 'Nadia Putri', 'admin6@fashionku.id', '$2y$10$dummyhashfortestingonly', 'Admin'),
('AD007', 'Fajar Hidayat', 'admin7@fashionku.id', '$2y$10$dummyhashfortestingonly', 'Admin'),
('AD008', 'Lina Kurnia', 'admin8@fashionku.id', '$2y$10$dummyhashfortestingonly', 'Admin'),
('AD009', 'Yoga Saputra', 'admin9@fashionku.id', '$2y$10$dummyhashfortestingonly', 'Admin'),
('AD010', 'Maya Anindita', 'admin10@fashionku.id', '$2y$10$dummyhashfortestingonly', 'Admin');

-- --------------------------------------------------------

--
-- Struktur dari tabel `alamat_pengiriman`
--

CREATE TABLE `alamat_pengiriman` (
  `ID_Alamat` varchar(7) NOT NULL,
  `ID_Pelanggan` varchar(7) DEFAULT NULL,
  `Alamat_Lengkap` varchar(255) DEFAULT NULL,
  `Kota` varchar(50) DEFAULT NULL,
  `Kode_Pos` varchar(10) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `alamat_pengiriman`
--

INSERT INTO `alamat_pengiriman` (`ID_Alamat`, `ID_Pelanggan`, `Alamat_Lengkap`, `Kota`, `Kode_Pos`) VALUES
('AL001', 'PE001', 'Jl. Melati No. 11, RT 02/RW 02', 'Jakarta', '11285'),
('AL002', 'PE002', 'Jl. Melati No. 12, RT 03/RW 03', 'Bandung', '14300'),
('AL003', 'PE003', 'Jl. Melati No. 13, RT 04/RW 04', 'Surabaya', '23585'),
('AL004', 'PE004', 'Jl. Melati No. 14, RT 05/RW 01', 'Yogyakarta', '56581'),
('AL005', 'PE005', 'Jl. Melati No. 15, RT 01/RW 02', 'Semarang', '22992'),
('AL006', 'PE006', 'Jl. Melati No. 16, RT 02/RW 03', 'Medan', '19858'),
('AL007', 'PE007', 'Jl. Melati No. 17, RT 03/RW 04', 'Makassar', '51624'),
('AL008', 'PE008', 'Jl. Melati No. 18, RT 04/RW 01', 'Denpasar', '12791'),
('AL009', 'PE009', 'Jl. Melati No. 19, RT 05/RW 02', 'Malang', '32053'),
('AL010', 'PE010', 'Jl. Melati No. 20, RT 01/RW 03', 'Bogor', '23509');

-- --------------------------------------------------------

--
-- Struktur dari tabel `detail_keranjang`
--

CREATE TABLE `detail_keranjang` (
  `ID_DetailKeranjang` varchar(10) NOT NULL,
  `ID_Keranjang` varchar(10) NOT NULL,
  `ID_Produk` varchar(10) NOT NULL,
  `Jumlah` int(11) NOT NULL,
  `Harga_Satuan` int(11) NOT NULL,
  `Subtotal` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `detail_keranjang`
--

INSERT INTO `detail_keranjang` (`ID_DetailKeranjang`, `ID_Keranjang`, `ID_Produk`, `Jumlah`, `Harga_Satuan`, `Subtotal`) VALUES
('DK001', 'KR001', 'PR001', 1, 99000, 99000),
('DK002', 'KR001', 'PR007', 2, 45000, 90000),
('DK003', 'KR002', 'PR002', 1, 159000, 159000),
('DK004', 'KR002', 'PR009', 1, 189000, 189000),
('DK005', 'KR003', 'PR003', 2, 199000, 398000),
('DK006', 'KR003', 'PR006', 1, 179000, 179000),
('DK007', 'KR004', 'PR004', 1, 139000, 139000),
('DK008', 'KR004', 'PR010', 1, 249000, 249000),
('DK009', 'KR005', 'PR005', 1, 229000, 229000),
('DK010', 'KR005', 'PR008', 1, 299000, 299000),
('DK011', 'KR006', 'PR001', 3, 99000, 297000),
('DK012', 'KR006', 'PR002', 1, 159000, 159000),
('DK013', 'KR007', 'PR007', 4, 45000, 180000),
('DK014', 'KR007', 'PR004', 1, 139000, 139000),
('DK015', 'KR008', 'PR009', 2, 189000, 378000),
('DK016', 'KR008', 'PR003', 1, 199000, 199000),
('DK017', 'KR009', 'PR008', 1, 299000, 299000),
('DK018', 'KR009', 'PR006', 1, 179000, 179000),
('DK019', 'KR010', 'PR010', 1, 249000, 249000),
('DK020', 'KR010', 'PR005', 2, 229000, 458000);

-- --------------------------------------------------------

--
-- Struktur dari tabel `detail_pesanan`
--

CREATE TABLE `detail_pesanan` (
  `ID_Detail` varchar(7) NOT NULL,
  `ID_Pesanan` varchar(7) DEFAULT NULL,
  `ID_Produk` varchar(7) DEFAULT NULL,
  `Jumlah` int(11) DEFAULT NULL,
  `Harga_Satuan` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `detail_pesanan`
--

INSERT INTO `detail_pesanan` (`ID_Detail`, `ID_Pesanan`, `ID_Produk`, `Jumlah`, `Harga_Satuan`) VALUES
('DT001', 'PS001', 'PR001', 2, 99000),
('DT002', 'PS002', 'PR002', 3, 159000),
('DT003', 'PS003', 'PR003', 1, 199000),
('DT004', 'PS004', 'PR004', 2, 139000),
('DT005', 'PS005', 'PR005', 3, 229000),
('DT006', 'PS006', 'PR006', 1, 179000),
('DT007', 'PS007', 'PR007', 2, 45000),
('DT008', 'PS008', 'PR008', 3, 299000),
('DT009', 'PS009', 'PR009', 1, 189000),
('DT010', 'PS010', 'PR010', 2, 249000);

-- --------------------------------------------------------

--
-- Struktur dari tabel `diskon_promosi`
--

CREATE TABLE `diskon_promosi` (
  `ID_Diskon` varchar(7) NOT NULL,
  `Kode_Diskon` varchar(50) DEFAULT NULL,
  `Persentase` int(11) DEFAULT NULL,
  `Tanggal_Berlaku` date DEFAULT NULL,
  `Tanggal_Akhir` date DEFAULT NULL,
  `Statues` varchar(20) DEFAULT NULL CHECK (`ID_Diskon` regexp '^DS[0-9]{3}$')
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `diskon_promosi`
--

INSERT INTO `diskon_promosi` (`ID_Diskon`, `Kode_Diskon`, `Persentase`, `Tanggal_Berlaku`, `Tanggal_Akhir`, `Statues`) VALUES
('DS001', 'NEWYEAR10', 10, '2025-11-02', '2026-01-01', 'Aktif'),
('DS002', 'FASHION15', 15, '2025-11-03', '2026-01-02', 'Aktif'),
('DS003', 'HEMAT20', 20, '2025-11-04', '2026-01-03', 'Aktif'),
('DS004', 'VIP25', 25, '2025-11-05', '2026-01-04', 'Aktif'),
('DS005', 'WEEKEND5', 5, '2025-11-06', '2026-01-05', 'Aktif'),
('DS006', 'PAYDAY12', 12, '2025-11-07', '2026-01-06', 'Aktif'),
('DS007', 'FLASH18', 18, '2025-11-08', '2026-01-07', 'Aktif'),
('DS008', 'BUNDLE8', 8, '2025-11-09', '2026-01-08', 'Aktif'),
('DS009', 'ONGKIR7', 7, '2025-11-10', '2026-01-09', 'Tidak Aktif'),
('DS010', 'EXTRA30', 30, '2025-11-11', '2026-01-10', 'Tidak Aktif');

-- --------------------------------------------------------

--
-- Struktur dari tabel `kategori_produk`
--

CREATE TABLE `kategori_produk` (
  `ID_Kategori` varchar(7) NOT NULL,
  `Nama_Kategori` varchar(100) DEFAULT NULL,
  `Deskripsi` text DEFAULT NULL CHECK (`ID_Kategori` regexp '^KT[0-9]{3}$')
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `kategori_produk`
--

INSERT INTO `kategori_produk` (`ID_Kategori`, `Nama_Kategori`, `Deskripsi`) VALUES
('KT001', 'Atasan', 'Kaos, kemeja, blus, dan item fashion bagian atas.'),
('KT002', 'Bawahan', 'Celana, rok, dan item fashion bagian bawah.'),
('KT003', 'Dress', 'Dress kasual hingga pesta.'),
('KT004', 'Outer', 'Jaket, cardigan, hoodie, dan outer lainnya.'),
('KT005', 'Hijab', 'Kerudung, pashmina, dan aksesorinya.'),
('KT006', 'Sepatu', 'Sneakers, heels, dan sepatu formal.'),
('KT007', 'Tas', 'Tote bag, sling bag, backpack, dan dompet.'),
('KT008', 'Aksesoris', 'Jam, topi, kacamata, dan perhiasan.'),
('KT009', 'Sportwear', 'Pakaian olahraga dan activewear.'),
('KT010', 'Formal', 'Setelan, blazer, dan fashion formal.');

-- --------------------------------------------------------

--
-- Struktur dari tabel `keranjang`
--

CREATE TABLE `keranjang` (
  `ID_Keranjang` varchar(10) NOT NULL,
  `ID_Pelanggan` varchar(10) NOT NULL,
  `Status_Keranjang` varchar(20) NOT NULL DEFAULT 'Aktif',
  `Tanggal_Dibuat` datetime NOT NULL DEFAULT current_timestamp(),
  `Tanggal_Diupdate` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `keranjang`
--

INSERT INTO `keranjang` (`ID_Keranjang`, `ID_Pelanggan`, `Status_Keranjang`, `Tanggal_Dibuat`, `Tanggal_Diupdate`) VALUES
('KR001', 'PE001', 'Aktif', '2025-11-25 10:15:00', NULL),
('KR002', 'PE002', 'Aktif', '2025-11-25 10:30:00', NULL),
('KR003', 'PE003', 'Aktif', '2025-11-25 11:00:00', NULL),
('KR004', 'PE004', 'Aktif', '2025-11-25 11:15:00', NULL),
('KR005', 'PE005', 'Aktif', '2025-11-25 12:00:00', NULL),
('KR006', 'PE006', 'Aktif', '2025-11-25 12:30:00', NULL),
('KR007', 'PE007', 'Aktif', '2025-11-25 13:00:00', NULL),
('KR008', 'PE008', 'Aktif', '2025-11-25 13:15:00', NULL),
('KR009', 'PE009', 'Aktif', '2025-11-25 14:00:00', NULL),
('KR010', 'PE010', 'Aktif', '2025-11-25 14:30:00', NULL);

-- --------------------------------------------------------

--
-- Struktur dari tabel `metode_bayar`
--

CREATE TABLE `metode_bayar` (
  `ID_Metode` varchar(7) NOT NULL,
  `Nama_Metode` varchar(15) DEFAULT NULL CHECK (`ID_Metode` regexp '^MT[0-9]{3}$')
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `metode_bayar`
--

INSERT INTO `metode_bayar` (`ID_Metode`, `Nama_Metode`) VALUES
('MT001', 'Transfer'),
('MT002', 'COD'),
('MT003', 'OVO'),
('MT004', 'DANA'),
('MT005', 'GoPay'),
('MT006', 'ShopeePay'),
('MT007', 'Kartu Kredit'),
('MT008', 'VA BCA'),
('MT009', 'VA BRI'),
('MT010', 'QRIS');

-- --------------------------------------------------------

--
-- Struktur dari tabel `pelanggan`
--

CREATE TABLE `pelanggan` (
  `ID_Pelanggan` varchar(7) NOT NULL,
  `Nama` varchar(100) DEFAULT NULL,
  `Email` varchar(100) DEFAULT NULL,
  `Telepon` varchar(20) DEFAULT NULL,
  `Password` varchar(255) DEFAULT NULL CHECK (`ID_Pelanggan` regexp '^PE[0-9]{3}$')
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `pelanggan`
--

INSERT INTO `pelanggan` (`ID_Pelanggan`, `Nama`, `Email`, `Telepon`, `Password`) VALUES
('PE001', 'Ayu Nirmala', 'user1@mail.id', '089252809763', 'password123'),
('PE002', 'Dimas Nugroho', 'user2@mail.id', '084616884461', 'password123'),
('PE003', 'Rani Maharani', 'user3@mail.id', '085992841734', 'password123'),
('PE004', 'Taufik Ramadhan', 'user4@mail.id', '089702325652', 'password123'),
('PE005', 'Sarah Amalia', 'user5@mail.id', '086395331382', 'password123'),
('PE006', 'Ilham Fauzi', 'user6@mail.id', '081358445295', 'password123'),
('PE007', 'Nisa Khairunnisa', 'user7@mail.id', '083442489628', 'password123'),
('PE008', 'Bagas Prakoso', 'user8@mail.id', '081610204777', 'password123'),
('PE009', 'Putri Sekar', 'user9@mail.id', '085058052218', 'password123'),
('PE010', 'Arief Wicaksono', 'user10@mail.id', '083335587457', 'password123');

-- --------------------------------------------------------

--
-- Struktur dari tabel `pembayaran`
--

CREATE TABLE `pembayaran` (
  `ID_Pembayaran` varchar(7) NOT NULL,
  `ID_Pesanan` varchar(7) DEFAULT NULL,
  `ID_Metode` varchar(7) DEFAULT NULL,
  `Jumlah_Bayar` int(11) DEFAULT NULL,
  `Tanggal_Bayar` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `pembayaran`
--

INSERT INTO `pembayaran` (`ID_Pembayaran`, `ID_Pesanan`, `ID_Metode`, `Jumlah_Bayar`, `Tanggal_Bayar`) VALUES
('PB001', 'PS001', 'MT001', 178200, '2025-11-17'),
('PB002', 'PS002', 'MT002', 405450, '2025-11-18'),
('PB003', 'PS003', 'MT003', 477600, '2025-11-19'),
('PB004', 'PS004', 'MT004', 312750, '2025-11-20'),
('PB005', 'PS005', 'MT005', 652650, '2025-11-21'),
('PB006', 'PS006', 'MT006', 315120, '2025-11-22'),
('PB007', 'PS007', 'MT007', 221400, '2025-11-23'),
('PB008', 'PS008', 'MT008', 825816, '2025-11-24'),
('PB009', 'PS009', 'MT009', 378000, '2025-11-25'),
('PB010', 'PS010', 'MT010', 498000, '2025-11-26');

-- --------------------------------------------------------

--
-- Struktur dari tabel `pesanan`
--

CREATE TABLE `pesanan` (
  `ID_Pesanan` varchar(7) NOT NULL,
  `ID_Pelanggan` varchar(7) DEFAULT NULL,
  `Status_Pesanan` varchar(50) DEFAULT NULL,
  `Tanggal_Pesan` date DEFAULT NULL,
  `ID_Alamat` varchar(7) DEFAULT NULL,
  `ID_Diskon` varchar(7) DEFAULT NULL,
  `Total_Harga` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `pesanan`
--

INSERT INTO `pesanan` (`ID_Pesanan`, `ID_Pelanggan`, `Status_Pesanan`, `Tanggal_Pesan`, `ID_Alamat`, `ID_Diskon`, `Total_Harga`) VALUES
('PS001', 'PE001', 'Menunggu Pembayaran', '2025-11-16', 'AL001', 'DS001', 178200),
('PS002', 'PE002', 'Diproses', '2025-11-17', 'AL002', 'DS002', 405450),
('PS003', 'PE003', 'Dikirim', '2025-11-18', 'AL003', 'DS003', 477600),
('PS004', 'PE004', 'Selesai', '2025-11-19', 'AL004', 'DS004', 312750),
('PS005', 'PE005', 'Dibatalkan', '2025-11-20', 'AL005', 'DS005', 652650),
('PS006', 'PE006', 'Menunggu Pembayaran', '2025-11-21', 'AL006', 'DS006', 315120),
('PS007', 'PE007', 'Diproses', '2025-11-22', 'AL007', 'DS007', 221400),
('PS008', 'PE008', 'Dikirim', '2025-11-23', 'AL008', 'DS008', 825816),
('PS009', 'PE009', 'Selesai', '2025-11-24', 'AL009', NULL, 378000),
('PS010', 'PE010', 'Dibatalkan', '2025-11-25', 'AL010', NULL, 498000);

-- --------------------------------------------------------

--
-- Struktur dari tabel `produk`
--

CREATE TABLE `produk` (
  `ID_Produk` varchar(7) NOT NULL,
  `Nama_Produk` varchar(100) DEFAULT NULL,
  `Harga` int(11) DEFAULT NULL,
  `Stok` int(11) DEFAULT NULL,
  `ID_Kategori` varchar(7) DEFAULT NULL,
  `ID_Admin` varchar(7) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `produk`
--

INSERT INTO `produk` (`ID_Produk`, `Nama_Produk`, `Harga`, `Stok`, `ID_Kategori`, `ID_Admin`) VALUES
('PR001', 'Kaos Basic Oversize', 99000, 120, 'KT001', 'AD002'),
('PR002', 'Kemeja Linen', 159000, 80, 'KT001', 'AD003'),
('PR003', 'Celana Chino', 199000, 60, 'KT002', 'AD004'),
('PR004', 'Rok Plisket', 139000, 70, 'KT002', 'AD005'),
('PR005', 'Dress Floral Midi', 229000, 45, 'KT003', 'AD006'),
('PR006', 'Cardigan Rajut', 179000, 50, 'KT004', 'AD007'),
('PR007', 'Pashmina Ceruty', 45000, 200, 'KT005', 'AD008'),
('PR008', 'Sneakers Putih', 299000, 40, 'KT006', 'AD009'),
('PR009', 'Sling Bag Mini', 189000, 55, 'KT007', 'AD010'),
('PR010', 'Jam Tangan Casual', 249000, 35, 'KT008', 'AD001');

-- --------------------------------------------------------

--
-- Struktur dari tabel `ulasan_produk`
--

CREATE TABLE `ulasan_produk` (
  `ID_Ulasan` varchar(7) NOT NULL,
  `ID_Pelanggan` varchar(7) DEFAULT NULL,
  `ID_Produk` varchar(7) DEFAULT NULL,
  `Rating` int(11) DEFAULT NULL,
  `Komentar` text DEFAULT NULL,
  `Tanggal_Ulasan` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `ulasan_produk`
--

INSERT INTO `ulasan_produk` (`ID_Ulasan`, `ID_Pelanggan`, `ID_Produk`, `Rating`, `Komentar`, `Tanggal_Ulasan`) VALUES
('UL001', 'PE001', 'PR001', 2, 'Kualitas bagus, bahan adem.', '2025-11-21'),
('UL002', 'PE002', 'PR002', 3, 'Ukuran pas dan jahitan rapi.', '2025-11-22'),
('UL003', 'PE003', 'PR003', 4, 'Pengiriman cepat, sesuai foto.', '2025-11-23'),
('UL004', 'PE004', 'PR004', 5, 'Nyaman dipakai, recommended!', '2025-11-24'),
('UL005', 'PE005', 'PR005', 1, 'Warnanya cantik, tidak menerawang.', '2025-11-25'),
('UL006', 'PE006', 'PR006', 2, 'Harga sepadan dengan kualitas.', '2025-11-26'),
('UL007', 'PE007', 'PR007', 3, 'Modelnya keren, gampang dipadu-padankan.', '2025-11-27'),
('UL008', 'PE008', 'PR008', 4, 'Packing rapi, barang aman.', '2025-11-28'),
('UL009', 'PE009', 'PR009', 5, 'Sesuai ekspektasi, bakal repeat order.', '2025-11-29'),
('UL010', 'PE010', 'PR010', 1, 'Sangat puas, mantap!', '2025-11-30');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `admin`
--
ALTER TABLE `admin`
  ADD PRIMARY KEY (`ID_Admin`);

--
-- Indeks untuk tabel `alamat_pengiriman`
--
ALTER TABLE `alamat_pengiriman`
  ADD PRIMARY KEY (`ID_Alamat`),
  ADD KEY `ID_Pelanggan` (`ID_Pelanggan`);

--
-- Indeks untuk tabel `detail_keranjang`
--
ALTER TABLE `detail_keranjang`
  ADD PRIMARY KEY (`ID_DetailKeranjang`),
  ADD KEY `idx_detail_keranjang_keranjang` (`ID_Keranjang`),
  ADD KEY `idx_detail_keranjang_produk` (`ID_Produk`);

--
-- Indeks untuk tabel `detail_pesanan`
--
ALTER TABLE `detail_pesanan`
  ADD PRIMARY KEY (`ID_Detail`),
  ADD KEY `ID_Pesanan` (`ID_Pesanan`),
  ADD KEY `ID_Produk` (`ID_Produk`);

--
-- Indeks untuk tabel `diskon_promosi`
--
ALTER TABLE `diskon_promosi`
  ADD PRIMARY KEY (`ID_Diskon`);

--
-- Indeks untuk tabel `kategori_produk`
--
ALTER TABLE `kategori_produk`
  ADD PRIMARY KEY (`ID_Kategori`);

--
-- Indeks untuk tabel `keranjang`
--
ALTER TABLE `keranjang`
  ADD PRIMARY KEY (`ID_Keranjang`),
  ADD KEY `idx_keranjang_pelanggan` (`ID_Pelanggan`);

--
-- Indeks untuk tabel `metode_bayar`
--
ALTER TABLE `metode_bayar`
  ADD PRIMARY KEY (`ID_Metode`);

--
-- Indeks untuk tabel `pelanggan`
--
ALTER TABLE `pelanggan`
  ADD PRIMARY KEY (`ID_Pelanggan`);

--
-- Indeks untuk tabel `pembayaran`
--
ALTER TABLE `pembayaran`
  ADD PRIMARY KEY (`ID_Pembayaran`),
  ADD KEY `ID_Pesanan` (`ID_Pesanan`),
  ADD KEY `ID_Metode` (`ID_Metode`);

--
-- Indeks untuk tabel `pesanan`
--
ALTER TABLE `pesanan`
  ADD PRIMARY KEY (`ID_Pesanan`),
  ADD KEY `ID_Pelanggan` (`ID_Pelanggan`),
  ADD KEY `ID_Alamat` (`ID_Alamat`),
  ADD KEY `ID_Diskon` (`ID_Diskon`);

--
-- Indeks untuk tabel `produk`
--
ALTER TABLE `produk`
  ADD PRIMARY KEY (`ID_Produk`),
  ADD KEY `ID_Kategori` (`ID_Kategori`),
  ADD KEY `ID_Admin` (`ID_Admin`);

--
-- Indeks untuk tabel `ulasan_produk`
--
ALTER TABLE `ulasan_produk`
  ADD PRIMARY KEY (`ID_Ulasan`),
  ADD KEY `ID_Pelanggan` (`ID_Pelanggan`),
  ADD KEY `ID_Produk` (`ID_Produk`);

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `alamat_pengiriman`
--
ALTER TABLE `alamat_pengiriman`
  ADD CONSTRAINT `alamat_pengiriman_ibfk_1` FOREIGN KEY (`ID_Pelanggan`) REFERENCES `pelanggan` (`ID_Pelanggan`);

--
-- Ketidakleluasaan untuk tabel `detail_keranjang`
--
ALTER TABLE `detail_keranjang`
  ADD CONSTRAINT `fk_detail_keranjang_keranjang` FOREIGN KEY (`ID_Keranjang`) REFERENCES `keranjang` (`ID_Keranjang`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_detail_keranjang_produk` FOREIGN KEY (`ID_Produk`) REFERENCES `produk` (`ID_Produk`) ON UPDATE CASCADE;

--
-- Ketidakleluasaan untuk tabel `detail_pesanan`
--
ALTER TABLE `detail_pesanan`
  ADD CONSTRAINT `detail_pesanan_ibfk_1` FOREIGN KEY (`ID_Pesanan`) REFERENCES `pesanan` (`ID_Pesanan`),
  ADD CONSTRAINT `detail_pesanan_ibfk_2` FOREIGN KEY (`ID_Produk`) REFERENCES `produk` (`ID_Produk`);

--
-- Ketidakleluasaan untuk tabel `keranjang`
--
ALTER TABLE `keranjang`
  ADD CONSTRAINT `fk_keranjang_pelanggan` FOREIGN KEY (`ID_Pelanggan`) REFERENCES `pelanggan` (`ID_Pelanggan`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Ketidakleluasaan untuk tabel `pembayaran`
--
ALTER TABLE `pembayaran`
  ADD CONSTRAINT `pembayaran_ibfk_1` FOREIGN KEY (`ID_Pesanan`) REFERENCES `pesanan` (`ID_Pesanan`),
  ADD CONSTRAINT `pembayaran_ibfk_2` FOREIGN KEY (`ID_Metode`) REFERENCES `metode_bayar` (`ID_Metode`);

--
-- Ketidakleluasaan untuk tabel `pesanan`
--
ALTER TABLE `pesanan`
  ADD CONSTRAINT `pesanan_ibfk_1` FOREIGN KEY (`ID_Pelanggan`) REFERENCES `pelanggan` (`ID_Pelanggan`),
  ADD CONSTRAINT `pesanan_ibfk_2` FOREIGN KEY (`ID_Alamat`) REFERENCES `alamat_pengiriman` (`ID_Alamat`),
  ADD CONSTRAINT `pesanan_ibfk_3` FOREIGN KEY (`ID_Diskon`) REFERENCES `diskon_promosi` (`ID_Diskon`);

--
-- Ketidakleluasaan untuk tabel `produk`
--
ALTER TABLE `produk`
  ADD CONSTRAINT `produk_ibfk_1` FOREIGN KEY (`ID_Kategori`) REFERENCES `kategori_produk` (`ID_Kategori`),
  ADD CONSTRAINT `produk_ibfk_2` FOREIGN KEY (`ID_Admin`) REFERENCES `admin` (`ID_Admin`);

--
-- Ketidakleluasaan untuk tabel `ulasan_produk`
--
ALTER TABLE `ulasan_produk`
  ADD CONSTRAINT `ulasan_produk_ibfk_1` FOREIGN KEY (`ID_Pelanggan`) REFERENCES `pelanggan` (`ID_Pelanggan`),
  ADD CONSTRAINT `ulasan_produk_ibfk_2` FOREIGN KEY (`ID_Produk`) REFERENCES `produk` (`ID_Produk`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
