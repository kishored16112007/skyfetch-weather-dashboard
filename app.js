// Your OpenWeatherMap API Key
const API_KEY = '31ba4b69c862f494d6936a970718c5f9';

// API URL
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Fetch weather
function getWeather(city) {
    const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;

    axios.get(url)
        .then(function(response) {
            console.log("Weather Data:", response.data);
            displayWeather(response.data);
        })
        .catch(function(error) {
            console.error("Error:", error);
            document.getElementById('weather-display').innerHTML =
                '<p>Could not fetch weather data ❌</p>';
        });
}

// Display weather
function displayWeather(data) {
    const cityName = data.name;
    const temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;

    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    const weatherHTML = `
        <div class="weather-info">
            <h2 class="city-name">${cityName}</h2>
            <img src="${iconUrl}" class="weather-icon">
            <div class="temperature">${temperature}°C</div>
            <p class="description">${description}</p>
        </div>
    `;

    document.getElementById('weather-display').innerHTML = weatherHTML;
}

// Default city
getWeather("London");