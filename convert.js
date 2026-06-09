const celsiusTemps = [0, 20, 30, 40];

const fahrenheitTemps = celsiusTemps.map(temp =>
    (temp * 9/5) + 32
);

console.log("Fahrenheit:", fahrenheitTemps);