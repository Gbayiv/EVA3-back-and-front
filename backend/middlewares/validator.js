'use strict';
const xss = require('xss');

// Campos estrictamente prohibidos (CV Ciego)
const CAMPOS_SENSIBLES = new Set(['nombre', 'apellido', 'rut', 'dni', 'edad', 'genero', 'foto', 'direccion', 'telefono_personal']);

function sanitizarObjeto(obj) {
  if (typeof obj !== 'object' || obj === null) return obj;
  const sanitizado = Array.isArray(obj) ? [] : {};
  for (const [clave, valor] of Object.entries(obj)) {
    if (typeof valor === 'string') sanitizado[clave] = xss(valor.trim());
    else if (typeof valor === 'object') sanitizado[clave] = sanitizarObjeto(valor);
    else sanitizado[clave] = valor;
  }
  return sanitizado;
}

function sanitizarBody(req, res, next) {
  if (req.body && typeof req.body === 'object') req.body = sanitizarObjeto(req.body);
  next();
}

function detectarCamposSensibles(req, res, next) {
  const body = req.body;
  if (!body) return next();
  
  for (const clave of Object.keys(body)) {
    if (CAMPOS_SENSIBLES.has(clave.toLowerCase())) {
      return res.status(400).json({ success: false, message: `El campo '${clave}' no está permitido en un perfil CV ciego.` });
    }
  }
  next();
}

module.exports = { sanitizarBody, detectarCamposSensibles };