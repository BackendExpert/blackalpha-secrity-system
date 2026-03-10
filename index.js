const helmet = require("helmet");
const rateLimiter = require("./src/middleware/rateLimiter");
const riskEngine = require("./src/middleware/riskEngine");
const firewall = require("./src/middleware/firewall");

module.exports = function blackalpha(options = {}) {

    return [
        helmet(),
        rateLimiter(options),
        riskEngine(options),
        firewall(options)
    ];
};