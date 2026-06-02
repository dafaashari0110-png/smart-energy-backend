/**
 * GET /api/history
 * Riwayat prediksi pengguna
 * DUMMY DATA — ganti dengan query database saat database sudah terhubung
 */

const dummyHistory = [
  {
    id: 1,
    kwh: 250,
    month: '2026-05',
    prediction: 265.3,
    status: 'success',
    createdAt: '2026-05-01T08:00:00.000Z',
  },
  {
    id: 2,
    kwh: 300,
    month: '2026-04',
    prediction: 312.7,
    status: 'success',
    createdAt: '2026-04-01T08:00:00.000Z',
  },
  {
    id: 3,
    kwh: 180,
    month: '2026-03',
    prediction: 195.1,
    status: 'success',
    createdAt: '2026-03-01T08:00:00.000Z',
  },
];

const getHistory = (req, res) => {
  res.status(200).json({
    status: 'success',
    total: dummyHistory.length,
    data: dummyHistory,
  });
};

module.exports = { getHistory };
