
# FinTrack Pro - Personal Finance Tracker

Aplikasi pencatatan keuangan profesional dengan Node.js, PostgreSQL, dan React.

## Cara Menjalankan (Lokal)

1. **Prasyarat**: Pastikan Node.js sudah terinstal.
2. **Setup Database**: Script SQL ada di `backend/database.sql`. Gunakan PostgreSQL.
3. **Install Dependensi**:
   ```bash
   npm install
   ```
4. **Jalankan Server**:
   ```bash
   npm start
   ```
5. **Buka Frontend**: Buka file `index.html` di browser Anda.

## Fitur Utama
- Dashboard Interaktif dengan Grafik Recharts.
- Filter Transaksi berdasarkan Tipe & Kategori.
- Sistem Saldo Otomatis (Database Real-time).
- Login & Register Aman (JWT & Bcrypt).
- Role-based Access (Admin & User).
