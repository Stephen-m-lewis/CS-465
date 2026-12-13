// Stephen Lewis
// Routes for reading and maintaining trips.
const express = require('express');
const router = express.Router();
const ctrlTrips = require('../controllers/trips');
const authController = require('../controllers/authentication');
const { expressjwt } = require('express-jwt');
const jwtSecret = require('../config/secret');

// Verify signature and expiration before a request can reach a write controller.
const authenticateJWT = expressjwt({
    secret: jwtSecret(),
    algorithms: ['HS256']
});


// Allow the local Angular admin site to access the API.
router.use((req, res, next) => {
    const origin = req.get('Origin');
    if (origin === 'http://localhost:4200' || origin === 'http://127.0.0.1:4200') {
        res.header('Access-Control-Allow-Origin', origin);
        res.header('Vary', 'Origin');
    }
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
    }
    next();
});

router.post('/register', authController.register);
router.post('/login', authController.login);

router.route('/trips')
    .get(ctrlTrips.tripsList)
    .post(authenticateJWT, ctrlTrips.tripsAddTrip);

router.route('/trips/:tripCode')
    .get(ctrlTrips.tripsFindByCode)
    .put(authenticateJWT, ctrlTrips.tripsUpdateTrip)
    .delete(authenticateJWT, ctrlTrips.tripsDeleteTrip);

module.exports = router;
