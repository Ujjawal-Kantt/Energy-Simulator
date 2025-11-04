import { simulateEnergy } from "../utils/simulationEngine.js";
import { generateWeather } from "../utils/weatherEngine.js";

export const runSimulation = (req, res, next) => {
    try {
        const userInput = req.body;
        if (!userInput.solar || !userInput.wind || !userInput.hydro || !userInput.battery) {
            res.status(400);
            throw new Error("Incomplete energy source data");
        }

        const weather = generateWeather();
        const results = simulateEnergy(userInput, weather);

        res.json({ weather, results });
    } catch (error) {
        next(error);
    }
};
