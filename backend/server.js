// Backend principal para ISO 9001
const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cors());

// Configuración de la base de datos
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root123', // Cambia por tu contraseña
  database: 'iso9001'
});

db.connect((err) => {
  if (err) throw err;
  console.log('Conectado a MySQL');
});

// Ruta de login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  db.query('SELECT * FROM users WHERE username = ? AND password = ?', [username, password], (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en el servidor' });
    if (results.length > 0) {
      res.json({ success: true });
    } else {
      res.status(401).json({ success: false, message: 'Credenciales incorrectas' });
    }
  });
});

// Ruta para registro de empresa
app.post('/api/empresa', (req, res) => {
  const data = req.body;
  db.query('INSERT INTO empresas SET ?', data, (err, result) => {
    if (err) return res.status(500).json({ error: 'Error al registrar empresa' });
    res.json({ success: true, id: result.insertId });
  });
});

// Puerto
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en puerto ${PORT}`);
});
