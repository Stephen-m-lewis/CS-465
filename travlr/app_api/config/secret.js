// Stephen Lewis
// Keep the signing key outside the source code.
function jwtSecret() {
    const secret = process.env.JWT_SECRET;
    if (!secret || secret.length < 32) {
        throw new Error('JWT_SECRET is missing or too short. Run npm run setup:auth first.');
    }
    return secret;
}

module.exports = jwtSecret;
