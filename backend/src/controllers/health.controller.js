import mongoose from "mongoose";

export const getHealth = (req, res) => {
    const isDatabaseConnected = mongoose.connection.readyState === 1;

    const status = isDatabaseConnected ? "healthy" : "unhealthy";

    return  res.status(isDatabaseConnected ? 200 : 503).json({
        seccuss: isDatabaseConnected,
        message: "AI Helpdesk API health check",
        data: {
            application: "AI HelpDesk",
            status,
            database: isDatabaseConnected ? "connected" : "disconnected",
            environment: process.env.NODE_ENV,
            timestamp: new Date().toISOString(),
        }
    });
}