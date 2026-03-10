module.exports = function () {

    return (req, res, next) => {

        const blockedAgents = ["sqlmap", "nikto"];

        const agent = req.headers["user-agent"] || "";

        for (let tool of blockedAgents) {
            if (agent.toLowerCase().includes(tool)) {
                return res.status(403).json({
                    status: "blocked",
                    reason: "Firewall Rule Triggered"
                });
            }
        }

        next();
    };
};