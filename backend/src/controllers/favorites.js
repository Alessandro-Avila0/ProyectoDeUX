const Favorite = require('../models/Favorite');

exports.list = async (req, res) => {
  const favorites = await Favorite.find({ userId: req.userId }).sort({ createdAt: -1 });
  res.json(favorites);
};

exports.add = async (req, res) => {
  const { movieId, title, posterPath, voteAverage } = req.body ?? {};
  if (!Number.isInteger(movieId) || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ message: 'movieId y title son obligatorios' });
  }
  try {
    const fav = await Favorite.create({ userId: req.userId, movieId, title, posterPath, voteAverage });
    res.status(201).json(fav);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'Ya está en favoritos' });
    throw err;
  }
};

exports.remove = async (req, res) => {
  const movieId = Number(req.params.movieId);
  if (!Number.isInteger(movieId)) {
    return res.status(400).json({ message: 'movieId inválido' });
  }
  await Favorite.deleteOne({ userId: req.userId, movieId });
  res.status(204).end();
};