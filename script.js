// PASTE YOUR ACTUAL OPENWEATHERMAP API KEY BELOW
// Example: const API_KEY = 'a1b2c3d4e5f6g7h8i9j0';
const API_KEY = 'ef829ddb06bcee9db18a97980ae117a4'; 

const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const weatherDisplay = document.getElementById('weatherDisplay');

// Trigger search on button click
searchBtn.addEventListener('click', () => {
    const cityName = cityInput.value.trim();
    if (cityName) {
        weatherDisplay.innerHTML = '<p>Fetching weather...</p>';
        getWeatherData(cityName);
    } else {
        weatherDisplay.innerHTML = '<p class="error-text">Please enter a city name.</p>';
    }
});

// Trigger search when pressing "Enter" in the input field
cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        searchBtn.click();
    }
});

async function getWeatherData(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const response = await fetch(url);

        // Smart Error Handling
        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('API Key is invalid or still activating (wait 15 mins).');
            } else if (response.status === 404) {
                throw new Error('City not found. Check your spelling.');
            } else {
                throw new Error(`Server error: ${response.status}`);
            }
        }

        const data = await response.json();
        displayWeather(data);

    } catch (error) {
        weatherDisplay.innerHTML = `<p class="error-text">${error.message}</p>`;
    }
}

function displayWeather(data) {
    const { name } = data;
    const { temp, humidity } = data.main;
    const { description } = data.weather[0];
    const { speed } = data.wind;

    weatherDisplay.innerHTML = `
        <h3>${name}</h3>
        <p><strong>Temperature:</strong> ${temp}°C</p>
        <p><strong>Condition:</strong> ${description}</p>
        <p><strong>Humidity:</strong> ${humidity}%</p>
        <p><strong>Wind Speed:</strong> ${speed} m/s</p>
    `;
}