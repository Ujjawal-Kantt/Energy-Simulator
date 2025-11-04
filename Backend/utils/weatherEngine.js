export const generateWeather = () => {
    const weatherTypes = ["Sunny", "Windy", "Rainy", "Cloudy"];
    const selected = weatherTypes[Math.floor(Math.random() * weatherTypes.length)];

    const weather = {
        type: selected,
        sunlight: selected === "Sunny" ? Math.random() * 0.5 + 0.5 : Math.random() * 0.3,
        windSpeed: selected === "Windy" ? Math.random() * 8 + 7 : Math.random() * 5,
        rainfall: selected === "Rainy" ? Math.random() * 0.8 + 0.2 : Math.random() * 0.2,
        timestamp: new Date(),
    };

    return weather;
};
