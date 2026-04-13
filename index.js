const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Motor de vistas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Rutas
const rutas = require('./routes/rutas');
app.use('/', rutas);

// Servidor
app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});