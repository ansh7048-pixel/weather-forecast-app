// Academic practice project: weather API response mapping starter
// Keep your real API key in an environment variable - never commit it.

function mapWeather(apiResponse) {
  return {
    city: apiResponse.name,
    temperatureC: Math.round(apiResponse.main.temp),
    feelsLikeC: Math.round(apiResponse.main.feels_like),
    humidity: apiResponse.main.humidity,
    windSpeed: apiResponse.wind.speed,
    condition: apiResponse.weather[0].description,
  };
}

async function fetchWeather(city, apiKey) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("City not found");
  return mapWeather(await response.json());
}

// Sample response so the mapping can be tested without an API key.
const sample = { name: "Mumbai", main: { temp: 31.4, feels_like: 35.1, humidity: 72 }, wind: { speed: 4.6 }, weather: [{ description: "haze" }] };
console.log(mapWeather(sample));
