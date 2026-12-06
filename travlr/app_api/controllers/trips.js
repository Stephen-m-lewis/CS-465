// Stephen Lewis
// Handles requests for trip information from MongoDB.

const Trip = require('../models/travlr');

// Get all trips from the database.
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({}).exec();
        return res.status(200).json(trips);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// Find a specific trip using its trip code.
const tripsFindByCode = async (req, res) => {
    try {
        const trip = await Trip.findOne({
            code: req.params.tripCode
        }).exec();

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trip);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};


// Only use the fields that belong to a trip.
const tripFields = (body) => ({
    code: body.code,
    name: body.name,
    length: body.length,
    start: body.start,
    resort: body.resort,
    perPerson: body.perPerson,
    image: body.image,
    description: body.description
});

const saveError = (res, err) => {
    if (err.code === 11000) {
        return res.status(409).json({ message: 'Trip code already exists' });
    }
    if (err.name === 'ValidationError' || err.name === 'CastError') {
        return res.status(400).json({ message: err.message });
    }
    return res.status(500).json({ message: err.message });
};

// Add a new trip to MongoDB.
const tripsAddTrip = async (req, res) => {
    try {
        const trip = await Trip.create(tripFields(req.body));
        return res.status(201).json(trip);
    } catch (err) {
        return saveError(res, err);
    }
};

// Find the original trip code and save the edited values.
const tripsUpdateTrip = async (req, res) => {
    try {
        const fields = tripFields(req.body);
        if (Object.values(fields).some(value => value === undefined)) {
            return res.status(400).json({ message: 'All trip fields are required' });
        }
        const trip = await Trip.findOneAndUpdate(
            { code: req.params.tripCode },
            { $set: fields },
            { new: true, runValidators: true }
        ).exec();
        if (!trip) {
            return res.status(404).json({ message: 'Trip not found' });
        }
        return res.status(200).json(trip);
    } catch (err) {
        return saveError(res, err);
    }
};

// Remove a trip using its code.
const tripsDeleteTrip = async (req, res) => {
    try {
        const trip = await Trip.findOneAndDelete({ code: req.params.tripCode }).exec();
        if (!trip) {
            return res.status(404).json({ message: 'Trip not found' });
        }
        return res.status(204).send();
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};
