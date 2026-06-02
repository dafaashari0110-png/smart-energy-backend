const mlService = require('../services/mlService');

/**
 * POST /api/predict
 * Menerima data dari React → validasi → kirim ke ML Service → balik ke React
 */
const predict = async (req, res, next) => {
  try {
    const { kwh, month } = req.body;

    // Kirim ke Python ML Service melalui mlService
    const result = await mlService.getPrediction({ kwh, month });

    res.status(200).json({
      status: 'success',
      data: {
        input: { kwh, month },
        prediction: result.prediction,
        unit: 'kWh',
        source: result.source || 'ml-service',
      },
    });
  } catch (error) {
    next(error); // Teruskan ke errorHandler
  }
};

module.exports = { predict };
