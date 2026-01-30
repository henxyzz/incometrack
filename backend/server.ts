
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';

const app = express();
const port = 8080;
const JWT_SECRET = 'fintrack_pro_ultra_secure_key_2025';

// 1. Middleware
app.use(cors()); 
app.use(express.json()); 

// 2. Database Connection
// Menggunakan PostgreSQL Clever Cloud (Anda bisa mengganti dengan koneksi lokal jika perlu)
const pool = new Pool({
  connectionString: 'postgres://uo94mjdexyyts6j1frwr:8NhJrDCawrLRQwv6pmgd@bj4suci4gjvyj2uthe4m-postgresql.services.clever-cloud.com:7932/bj4suci4gjvyj2uthe4m',
  ssl: { rejectUnauthorized: false }
});

pool.connect((err) => {
  if (err) console.error('❌ Database Error:', err.message);
  else console.log('✅ Terhubung ke PostgreSQL (Clever Cloud)');
});

// 3. Auth Middleware
const authenticateToken = (req: any, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Akses ditolak. Sesi tidak ditemukan.' });

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.status(403).json({ message: 'Sesi tidak valid.' });
    req.user = user;
    next();
  });
};

// 4. API Endpoints
// --- Register ---
app.post('/api/auth/register', async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO users (name, email, password, saldo) VALUES ($1, $2, $3, 0) RETURNING id, name, email',
      [name, email, hashedPassword]
    );
    res.status(201).json({ message: 'Akun berhasil dibuat!', user: result.rows[0] });
  } catch (err) {
    res.status(400).json({ message: 'Email sudah terdaftar.' });
  }
});

// --- Login ---
app.post('/api/auth/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];

    if (user && await bcrypt.compare(password, user.password)) {
      const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
      res.json({
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role, balance: parseInt(user.saldo) }
      });
    } else {
      res.status(401).json({ message: 'Email atau password salah.' });
    }
  } catch (err) {
    res.status(500).json({ message: 'Gangguan server.' });
  }
});

// --- Transaksi (Ambil & Simpan) ---
app.get('/api/transactions', authenticateToken, async (req: any, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM transactions WHERE user_id = $1 ORDER BY date DESC', [req.user.id]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Gagal memuat transaksi.' });
  }
});

app.post('/api/transactions', authenticateToken, async (req: any, res: Response) => {
  const { type, amount, category, note } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const tx = await client.query(
      'INSERT INTO transactions (user_id, type, amount, category, note) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [req.user.id, type, amount, category, note]
    );
    
    const updateSql = type === 'income' ? 'UPDATE users SET saldo = saldo + $1 WHERE id = $2' : 'UPDATE users SET saldo = saldo - $1 WHERE id = $2';
    await client.query(updateSql, [amount, req.user.id]);
    
    await client.query('COMMIT');
    res.status(201).json(tx.rows[0]);
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ message: 'Gagal memproses transaksi.' });
  } finally {
    client.release();
  }
});

app.listen(port, () => {
  console.log(`🚀 Server FinTrack Pro Berjalan: http://localhost:${port}`);
});
