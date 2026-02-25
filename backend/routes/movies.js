const express = require('express');
const router = express.Router();
const Overview = require('../models/Overview');
const Credits = require('../models/Credits');

/**
 * GET /api/overview
 * Получить список фильмов (можно добавить limit через query)
 */
router.get('/overview', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const movies = await Overview.find().limit(limit);
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * GET /api/credits
 * Получить данные по касту и съемочной группе
 */
router.get('/credits', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const credits = await Credits.find().limit(limit);
    res.json(credits);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
