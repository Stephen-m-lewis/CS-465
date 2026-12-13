// Stephen Lewis
const mongoose = require('mongoose');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const jwtSecret = require('../config/secret');

const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    hash: { type: String, required: true, select: false },
    salt: { type: String, required: true, select: false }
});

// Generate a separate salt for each password and store the derived hash.
const iterations = 210000;
userSchema.methods.setPassword = function(password) {
    this.salt = crypto.randomBytes(16).toString('hex');
    this.hash = crypto.pbkdf2Sync(password, this.salt, iterations, 64, 'sha512').toString('hex');
};

userSchema.methods.validPassword = function(password) {
    if (!this.hash || !this.salt) return false;
    const hash = crypto.pbkdf2Sync(password, this.salt, iterations, 64, 'sha512');
    const savedHash = Buffer.from(this.hash, 'hex');
    return savedHash.length === hash.length && crypto.timingSafeEqual(savedHash, hash);
};

// Tokens are signed on the server and expire one hour after login.
userSchema.methods.generateJWT = function() {
    return jwt.sign(
        { _id: this._id.toString(), email: this.email, name: this.name },
        jwtSecret(),
        { algorithm: 'HS256', expiresIn: '1h' }
    );
};

module.exports = mongoose.model('users', userSchema);
