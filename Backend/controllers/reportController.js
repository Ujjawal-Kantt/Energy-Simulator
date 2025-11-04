export const getReport = (req, res, next) => {
    try {
        const { simulationHistory } = req.body;
        if (!simulationHistory || simulationHistory.length === 0) {
            res.status(400);
            throw new Error("No simulation data provided");
        }

        const avgCO2 = (
            simulationHistory.reduce((sum, s) => sum + s.co2, 0) / simulationHistory.length
        ).toFixed(2);

        const avgRenewables = (
            simulationHistory.reduce((sum, s) => sum + s.totalRenewable, 0) /
            simulationHistory.length
        ).toFixed(2);

        res.json({
            averageCO2: avgCO2,
            averageRenewablePower: avgRenewables,
            insights: `You’ve reduced ${avgCO2} tons of CO₂ on average. Keep improving your mix! 🌱`,
        });
    } catch (error) {
        next(error);
    }
};
