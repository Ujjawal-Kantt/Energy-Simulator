export const simulateEnergy = (userInput, weather) => {
    const { solar, wind, hydro, battery } = userInput;

    const solarOutput = solar.capacity * weather.sunlight * solar.efficiency;
    const windOutput = wind.capacity * (weather.windSpeed / 15) * wind.efficiency;
    const hydroOutput = hydro.capacity * weather.rainfall * hydro.efficiency;
    const totalRenewable = solarOutput + windOutput + hydroOutput;

    const city = { baseDemand: 200, population: 50000 };
    const demand = city.baseDemand * (city.population / 50000) * (Math.random() * 0.4 + 0.8);

    let fossilUse = 0;
    let batteryCharge = battery.currentCharge;

    if (totalRenewable >= demand) {
        const surplus = totalRenewable - demand;
        batteryCharge = Math.min(battery.capacity, batteryCharge + surplus * 0.5);
    } else {
        const deficit = demand - totalRenewable;
        if (batteryCharge > deficit) batteryCharge -= deficit;
        else {
            fossilUse = deficit - batteryCharge;
            batteryCharge = 0;
        }
    }

    const co2 = fossilUse * 0.9;

    return {
        solarOutput,
        windOutput,
        hydroOutput,
        totalRenewable,
        demand,
        fossilUse,
        co2,
        batteryCharge,
        status:
            fossilUse === 0
                ? "All green – city fully powered by renewables! 🌿"
                : "Using fossil backup – optimize your mix ⚠️",
    };
};
