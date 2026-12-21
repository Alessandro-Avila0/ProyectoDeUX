const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    movieId: { type: Number, required: true }, // id de TMDB
    title: { type: String, required: true, trim: true },
    posterPath: { type: String, default: null },
    voteAverage: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Esto lo uso para evitar que se guarde la misma pelicula 
favoriteSchema.index({ userId: 1, movieId: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', favoriteSchema);