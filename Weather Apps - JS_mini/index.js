// WEATHER APP (Advanced Version)

const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apiKey = "dacfff0030b8fc26a879d5f858256b40";

weatherForm.addEventListener("submit", async e => {
    e.preventDefault();
    const city = cityInput.value.trim();

    if (city) {
        try {
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);
        } catch (error) {
            displayError(error.message);
        }
    } else {
        displayError("Please enter a city");
    }
});

async function getWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error("City not found");
    return await response.json();
}

function displayWeatherInfo(data) {
    const {
        name,
        sys: { country, sunrise, sunset },
        main: { temp, feels_like, temp_min, temp_max, humidity, pressure },
        weather: [{ description, icon }],
        wind: { speed, deg, gust },
        visibility,
        clouds: { all: cloudiness }
    } = data;

    card.innerHTML = `
        <h1>${name}, ${country}</h1>
        <img src="https://openweathermap.org/img/wn/${icon}@4x.png" alt="${description}">
        <p class="temp">${kelvinToC(temp)}°C / ${kelvinToF(temp)}°F</p>
        <p class="desc">${capitalize(description)}</p>
        <div class="details">
            <p><strong>Feels Like:</strong> ${kelvinToC(feels_like)}°C / ${kelvinToF(feels_like)}°F</p>
            <p><strong>Min Temp:</strong> ${kelvinToC(temp_min)}°C</p>
            <p><strong>Max Temp:</strong> ${kelvinToC(temp_max)}°C</p>
            <p><strong>Humidity:</strong> ${humidity}%</p>
            <p><strong>Pressure:</strong> ${pressure} hPa</p>
            <p><strong>Wind:</strong> ${speed} m/s, ${deg}°, Gust: ${gust || 0} m/s</p>
            <p><strong>Cloudiness:</strong> ${cloudiness}%</p>
            <p><strong>Visibility:</strong> ${(visibility / 1000).toFixed(1)} km</p>
            <p><strong>Sunrise:</strong> ${formatTime(sunrise, data.timezone)}</p>
            <p><strong>Sunset:</strong> ${formatTime(sunset, data.timezone)}</p>
        </div>
    `;
    card.style.display = "flex";
}

function kelvinToC(k) {
    return (k - 273.15).toFixed(1);
}

function kelvinToF(k) {
    return ((k - 273.15) * 9/5 + 32).toFixed(1);
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatTime(unix, timezone) {
    const date = new Date((unix + timezone) * 1000);
    return date.toUTCString().match(/(\d{1,2}:\d{2}:\d{2})/)[0];
}

function displayError(message) {
    card.innerHTML = `<p class="error">${message}</p>`;
    card.style.display = "flex";
}
