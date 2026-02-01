const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const dbConfig = {
  host: 'sql7.freesqldatabase.com',
  user: 'sql7815898',
  password: 'eiHZqyXdnC',
  database: 'sql7815898',
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10,
};

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

let pool;

async function initDb() {
  try {
    pool = mysql.createPool(dbConfig);
    const conn = await pool.getConnection();
    await conn.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_email VARCHAR(255),
        order_number VARCHAR(50) NOT NULL,
        order_date VARCHAR(100) NOT NULL,
        total DECIMAL(10,2) NOT NULL,
        items JSON NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    conn.release();
    console.log('Base de données prête.');
  } catch (err) {
    console.error('Erreur init DB:', err.message);
  }
}

app.post('/api/orders', async (req, res) => {
  try {
    const { userEmail, orderNumber, orderDate, total, items } = req.body;
    if (!orderNumber || !orderDate || total === undefined || !items) {
      return res.status(400).json({ error: 'Données manquantes' });
    }
    if (!pool) return res.status(503).json({ error: 'Base de données indisponible' });
    const [result] = await pool.execute(
      'INSERT INTO orders (user_email, order_number, order_date, total, items) VALUES (?, ?, ?, ?, ?)',
      [userEmail || null, orderNumber, orderDate, total, JSON.stringify(items)]
    );
    res.status(201).json({ id: result.insertId, orderNumber });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const email = req.query.email;
    if (!pool) return res.status(503).json({ error: 'Base de données indisponible' });
    let rows;
    if (email) {
      [rows] = await pool.execute('SELECT * FROM orders WHERE user_email = ? ORDER BY created_at DESC', [email]);
    } else {
      [rows] = await pool.execute('SELECT * FROM orders ORDER BY created_at DESC');
    }
    const orders = rows.map(r => ({
      id: r.id,
      userEmail: r.user_email,
      orderNumber: r.order_number,
      orderDate: r.order_date,
      total: parseFloat(r.total),
      items: typeof r.items === 'string' ? JSON.parse(r.items) : r.items,
    }));
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Serveur sur http://localhost:${PORT}`);
  });
});
