// Stephen Lewis
// Retrieve trip information through the REST API.

const apiURL = 'http://localhost:3000/api/trips';

// Get the trips and display them on the travel page.
const travel = async (req, res, next) => {
    try {
        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error('Unable to retrieve trips');
        }

        const trips = await response.json();

        res.render('travel', {
            title: 'Travel',
            layout: false,
            trips
        });
    } catch (err) {
        next(err);
    }
};

// Return the trip records as JSON for testing.
const tripsJSON = async (req, res, next) => {
    try {
        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error('Unable to retrieve trips');
        }

        const trips = await response.json();
        res.json(trips);
    } catch (err) {
        next(err);
    }
};

module.exports = { travel, tripsJSON };
