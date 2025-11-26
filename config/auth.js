module.exports = {
    jwtSecret: process.env.JWT_SECRET || "chavesecreta",
    jwtExpiresIn: "1h"
};