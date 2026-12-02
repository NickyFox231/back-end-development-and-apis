import { Router } from "express";
import { authenticate } from "../middleware/authenticate.js";
import { authorizeModification } from "../middleware/authorize.js";
import { getWatchlist, addMovie, updateMovie, deleteMovie } from "../utils/db.js";

const router = Router();

router.get("/:userId", authenticate, (req, res) => {
  const userId = Number(req.params.userId);
  const list = getWatchlist(userId);
  return res.status(200).json(list);
});

router.post("/:userId/movies", authenticate, authorizeModification, (req, res) => {
  const userId = Number(req.params.userId);
  const movie = addMovie(userId, req.body);
  return res.status(201).json(movie);
});

router.put("/:userId/movies/:movieId", authenticate, authorizeModification, (req, res) => {
  const userId = Number(req.params.userId);
  const movieId = Number(req.params.movieId);
  const updated = updateMovie(userId, movieId, req.body);
  return res.status(200).json(updated);
});

router.delete("/:userId/movies/:movieId", authenticate, authorizeModification, (req, res) => {
  const userId = Number(req.params.userId);
  const movieId = Number(req.params.movieId);
  const list = getWatchlist(userId);
  const movie = list.find(m => m.id === movieId);
  deleteMovie(userId, movieId);
  return res.status(200).json(movie);
});

export default router;
