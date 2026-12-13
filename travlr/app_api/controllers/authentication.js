// Stephen Lewis
const passport = require('passport');
const User = require('../models/user');

const hasText = value => typeof value === 'string' && value.trim().length > 0;
const validEmail = value => hasText(value) && value.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
const validPassword = value => hasText(value) && value.length <= 256;

const register = async (req, res) => {
    const { name, email, password } = req.body || {};
    if (!hasText(name) || name.length > 100 || !validEmail(email) || !validPassword(password)) {
        return res.status(400).json({ message: 'A valid name, email and password are required' });
    }
    try {
        const user = new User({ name, email });
        user.setPassword(password);
        await user.save();
        return res.status(201).json({ token: user.generateJWT() });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({ message: 'Email is already registered' });
        }
        return res.status(500).json({ message: 'Unable to register user' });
    }
};

const login = (req, res) => {
    const { email, password } = req.body || {};
    if (!validEmail(email) || !validPassword(password)) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    passport.authenticate('local', { session: false }, (err, user) => {
        if (err) return res.status(500).json({ message: 'Unable to log in' });
        if (!user) return res.status(401).json({ message: 'Invalid email or password' });
        return res.status(200).json({ token: user.generateJWT() });
    })(req, res);
};

module.exports = { register, login };
