const riskScore = require("../utils/riskScore");

const memory = {};

module.exports = function () {

    return (req, res, next) => {

        const ip = req.ip;

        if (!memory[ip]) {
            memory[ip] = { score: 0 };
        }

        if (!req.headers["authorization"]) {
            memory[ip].score += 15;
        }

        if (memory[ip].score > 70) {
            return res.status(403).json({
                status: "blocked",
                reason: "High Risk Activity Detected"
            });
        }

        next();
    };
};