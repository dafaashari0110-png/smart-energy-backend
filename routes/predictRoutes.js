const express = require('express');
const router = express.Router();
const { predict } = require('../controllers/predictController');
const { validatePredictRequest } = require('../middlewares/validator');

// POST /api/predict
router.post('/', validatePredictRequest, predict);

module.exports = router;
