'use strict';
const { pool } = require('../config/database');

async function crearPerfil(req, res, next) {
  try {
    const { titular_profesional, resumen_competencias, anios_experiencia, nivel_educacion, disponibilidad, modalidad_preferida, sector_industria_interes } = req.body;
    const codigo_perfil = `PRO-2026-${Math.floor(Math.random() * 10000)}`;
    
    const [result] = await pool.query(
      `INSERT INTO perfiles_cv_ciego (codigo_perfil, titular_profesional, resumen_competencias, anios_experiencia, nivel_educacion, disponibilidad, modalidad_preferida, sector_industria_interes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [codigo_perfil, titular_profesional, resumen_competencias, anios_experiencia, nivel_educacion, disponibilidad, modalidad_preferida, sector_industria_interes]
    );
    res.status(201).json({ success: true, data: { id: result.insertId, codigo_perfil } });
  } catch (error) { next(error); }
}

async function listarPerfiles(req, res, next) {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const page = parseInt(req.query.page) || 1;
    const offset = (page - 1) * limit;

    const [perfiles] = await pool.query('SELECT * FROM perfiles_cv_ciego WHERE is_active = TRUE ORDER BY created_at DESC LIMIT ? OFFSET ?', [limit, offset]);
    res.status(200).json({ success: true, data: perfiles });
  } catch (error) { next(error); }
}

async function actualizarPerfil(req, res, next) {
  try {
    const id = req.params.id;
    const campos = Object.keys(req.body).map(c => `${c} = ?`).join(', ');
    const valores = [...Object.values(req.body), id];
    
    if(!campos) return res.status(400).json({success: false, message: 'Nada que actualizar'});
    
    await pool.query(`UPDATE perfiles_cv_ciego SET ${campos} WHERE id = ? AND is_active = TRUE`, valores);
    res.status(200).json({ success: true, message: 'Perfil actualizado' });
  } catch (error) { next(error); }
}

async function desactivarPerfil(req, res, next) {
  try {
    // Implementación obligatoria de borrado lógico
    await pool.query('UPDATE perfiles_cv_ciego SET is_active = FALSE WHERE id = ?', [req.params.id]);
    res.status(200).json({ success: true, message: 'Borrado lógico aplicado' });
  } catch (error) { next(error); }
}

module.exports = { crearPerfil, listarPerfiles, actualizarPerfil, desactivarPerfil };