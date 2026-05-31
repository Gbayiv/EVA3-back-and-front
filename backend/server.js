'use strict';
require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const { testConnection } = require('./config/database');
const perfilRoutes = require('./routes/perfilRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Seguridad básica
app.use(helmet());

// CORS para conectar con tu Frontend de Vite
const origenesPermitidos = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173').split(',').map(o => o.trim());
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || origenesPermitidos.includes(origin)) callback(null, true);
    else callback(new Error('No permitido por CORS'));
  },
  credentials: true
}));

// Límite de peticiones
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use('/api/', limiter);

// Parseo de JSON
app.use(express.json({ limit: '10kb' }));

// Rutas
app.use('/api/v1/perfiles', perfilRoutes);

// Manejador de errores
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, error: 'ERROR_INTERNO', message: 'Error en el servidor.' });
});

async function iniciarServidor() {
  await testConnection();
  app.listen(PORT, () => {
    console.log(`🚀 ProviEmplea API corriendo en http://localhost:${PORT}`);
  });
}

iniciarServidor();