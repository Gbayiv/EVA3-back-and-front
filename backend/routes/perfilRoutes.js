'use strict';
const express = require('express');
const router = express.Router();
const { crearPerfil, listarPerfiles, actualizarPerfil, desactivarPerfil } = require('../controllers/perfilController');
const { sanitizarBody, detectarCamposSensibles } = require('../middlewares/validator');

// Se aplican las validaciones antes de tocar el controlador (Short-circuiting)
router.post('/', sanitizarBody, detectarCamposSensibles, crearPerfil);
router.get('/', listarPerfiles);
router.patch('/:id', sanitizarBody, detectarCamposSensibles, actualizarPerfil);
router.delete('/:id', desactivarPerfil);

module.exports = router;