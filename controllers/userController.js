/**
 * GET /api/user
 * Data pengguna yang sedang login
 * DUMMY DATA — ganti dengan query database + auth middleware nanti
 */

const dummyUser = {
  id: 1,
  name: 'User Demo',
  email: 'user@demo.com',
  role: 'user',
  createdAt: '2026-01-01T00:00:00.000Z',
};

const getUser = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: dummyUser,
  });
};

module.exports = { getUser };
