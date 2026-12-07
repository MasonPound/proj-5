const forecastModal = document.querySelector("#weather-modal");

const locations = [
    {
        name: "Lakeland",
        lat: 28.0395,
        lon: -81.9498
    },
    {
        name: "Miami",
        lat: 25.7617,
        lon: -80.1918
    },
    {
        name: "New York",
        lat: 40.7128,
        lon: -74.0060
    },
    {
        name: "Seattle",
        lat: 47.6062,
        lon: -122.3321
    }
];

function getWeatherInfo(code) {

    if ([0, 1].includes(code)) {
        return {
            icon: "sun",
            description: "Clear"
        };
    }

    if (code === 2) {
        return {
            icon: "cloud-sun",
            description: "Partly Cloudy"
        };
    }

    if (code === 3) {
        return {
            icon: "cloud",
            description: "Cloudy"
        };
    }

    if ([45, 48].includes(code)) {
        return {
            icon: "cloud-fog",
            description: "Fog"
        };
    }

    if ([51, 53, 55].includes(code)) {
        return {
            icon: "cloud-drizzle",
            description: "Light Rain"
        };
    }

    if ([61, 63, 80, 81].includes(code)) {
        return {
            icon: "cloud-rain",
            description: "Rain"
        };
    }

    if ([65, 82].includes(code)) {
        return {
            icon: "cloud-rain-wind",
            description: "Heavy Rain"
        };
    }

    if ([56, 57, 66, 67].includes(code)) {
        return {
            icon: "cloud-hail",
            description: "Icy Rain"
        };
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return {
            icon: "cloud-snow",
            description: "Snow"
        };
    }

    if ([95, 96, 99].includes(code)) {
        return {
            icon: "cloud-lightning",
            description: "Thunderstorm"
        };
    }

    return {
        icon: "circle-help",
        description: "Unknown"
    };
}

async function getWeatherData(lat, lon) {

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,wind_speed_10m_max&temperature_unit=fahrenheit&wind_speed_unit=mph&forecast_days=7`;

    const response = await fetch(url);

    return await response.json();
}

async function showForecast(location) {

    const data = await getWeatherData(location.lat, location.lon);

    document.querySelector("#modal-title").textContent =
        `Forecast for ${location.name}`;

    document.querySelector("#forecast-status").style.display = "none";

    const forecastList = document.querySelector("#forecast-list");

    forecastList.innerHTML = "";

    for (let i = 0; i < 7; i++) {

        const weather = getWeatherInfo(
            data.daily.weather_code[i]
        );

        forecastList.innerHTML += `
            <li class="flex items-center justify-between py-4">

                <div class="flex items-center gap-4">
                    <i data-lucide="${weather.icon}" class="h-8 w-8 text-sky-600"></i>

                    <div>
                        <p class="font-bold">${data.daily.time[i]}</p>
                        <p class="text-sm text-slate-500">${weather.description}</p>
                    </div>
                </div>

                <div class="text-right">
                    <p>High: ${Math.round(data.daily.temperature_2m_max[i])}°F</p>
                    <p>Low: ${Math.round(data.daily.temperature_2m_min[i])}°F</p>
                    <p>Wind: ${Math.round(data.daily.wind_speed_10m_max[i])} mph</p>
                </div>

            </li>
        `;
    }

    lucide.createIcons();

    forecastModal.showModal();
}

async function loadWeatherCards() {

    const weatherContainer = document.querySelector("#weather-cards");

    weatherContainer.innerHTML = "";

    locations.forEach(async (location, index) => {

        const data = await getWeatherData(location.lat, location.lon);

        const temperature = Math.round(data.current.temperature_2m);

        const weatherCode = data.current.weather_code;

        const weather = getWeatherInfo(weatherCode);

        weatherContainer.innerHTML += `
            <article class="weather-card rounded-3xl border border-sky-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                
                <div class="flex items-center justify-between gap-2">
                    <h3 class="text-xl font-extrabold">${location.name}</h3>
                    <i data-lucide="map-pin" class="h-4 w-4 text-sky-500"></i>
                </div>

                <p class="mt-2 min-h-10 text-sm text-slate-500">
                    ${weather.description} - ${temperature}°F
                </p>

                <div class="my-5 flex h-28 items-center justify-center rounded-2xl bg-sky-50">
                    <i data-lucide="${weather.icon}" class="h-14 w-14 text-sky-600"></i>
                </div>

                <button
                    type="button"
                    class="card-link flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white"
                    onclick="showForecast(locations[${index}])">
                    7-day forecast
                    <i data-lucide="arrow-right" class="h-4 w-4"></i>
                </button>

            </article>
        `;

        lucide.createIcons();
    });
}

loadWeatherCards();

document.querySelector("#close-modal").addEventListener("click", () => {
    forecastModal.close();
});

forecastModal.addEventListener("click", event => {

    const bounds = forecastModal.getBoundingClientRect();

    const outside =
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom;

    if (outside) {
        forecastModal.close();
    }
});

lucide.createIcons();