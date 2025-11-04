import { generateWeather } from "../utils/weatherEngine.js";

export const getWeather = (req, res, next) => {
    try {
        const weather = generateWeather();
        res.json(weather);
    } catch (error) {
        next(error);
    }
};
