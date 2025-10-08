import express from 'express';
import { addShow, getNowPlayingMovies, getShow, getShows } from '../controller/showController.js';

const router = express.Router();

router.get("/now-playing", getNowPlayingMovies);
router.post("/add", addShow);
router.get("/", getShows);
router.get("/:movieId", getShow);

export default router;