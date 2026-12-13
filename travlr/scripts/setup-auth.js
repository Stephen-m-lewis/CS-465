// Stephen Lewis
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const dotenv = require('dotenv');
const envPath = path.join(__dirname, '..', '.env');

// Make a different local secret for each installation; never print it.
if (fs.existsSync(envPath)) {
    const existing = dotenv.parse(fs.readFileSync(envPath));
    if (existing.JWT_SECRET && existing.JWT_SECRET.length >= 32) {
        console.log('A JWT secret is already configured.');
    } else if ('JWT_SECRET' in existing) {
        console.error('Replace the short or empty JWT_SECRET in .env with a random value.');
        process.exitCode = 1;
    } else {
        fs.appendFileSync(envPath, '\nJWT_SECRET=' + crypto.randomBytes(48).toString('hex') + '\n');
        console.log('Added JWT_SECRET to .env.');
    }
} else {
    fs.writeFileSync(envPath, 'JWT_SECRET=' + crypto.randomBytes(48).toString('hex') + '\n',
        { mode: 0o600, flag: 'wx' });
    console.log('Created .env with a local JWT secret.');
}
