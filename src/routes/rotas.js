const express = require('express');
const FilmeController = require('../controllers/filme.controller');

const router = express.Router();

router.get('/api/filme', FilmeController.listar);
router.post('/api/filme', FilmeController.criar);

module.exports = router;