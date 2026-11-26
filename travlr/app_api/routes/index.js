// Stephen Lewis
// Routes for retrieving trip information.

const express = require('express');
const router = express.Router();
const ctrlTrips = require('../controllers/trips');

// Get all trips.
router.get('/trips', ctrlTrips.tripsList);

// Get a trip by its code.
router.get('/trips/:tripCode', ctrlTrips.tripsFindByCode);

module.exports = router;
