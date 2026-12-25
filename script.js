
// ==========================================
// 1. SAMPLE WEATHER DATA
// ==========================================

const sampleWeather = {

  current: {
    city: "Chennai, India",
    temperature: 29,
    feelsLike: 32,
    condition: "Partly cloudy",
    humidity: "72%",
    wind: "14 km/h",
    uv: "6 · High",
    date: "2026-12-25"
  },

  daily: [
    {
      date: "2026-12-26",
      high: 31,
      low: 24,
      condition: "Sunny"
    },
    {
      date: "2026-12-27",
      high: 30,
      low: 24,
      condition: "Partly cloudy"
    },
    {
      date: "2026-12-28",
      high: 29,
      low: 23,
      condition: "Light rain"
    },
    {
      date: "2026-12-29",
      high: 30,
      low: 24,
      condition: "Cloudy"
    },
    {
      date: "2026-12-30",
      high: 32,
      low: 25,
      condition: "Sunny"
    },
    {
      date: "2026-12-31",
      high: 31,
      low: 24,
      condition: "Partly cloudy"
    },
    {
      date: "2027-01-01",
      high: 28,
      low: 23,
      condition: "Rain"
    }
  ]

};


// ==========================================
// 2. SELECT HTML ELEMENTS
// ==========================================

const form = document.querySelector("#search-form");

const cityInput = document.querySelector("#city-input");

const note = document.querySelector("#search-note");

const unitToggle = document.querySelector("#unit-toggle");

const forecastRow = document.querySelector("#forecast-row");


// ==========================================
// 3. TEMPERATURE UNIT
// ==========================================

// Default temperature unit is Celsius.

let unit = "C";


// Convert Celsius to Fahrenheit.

function toFahrenheit(c) {

  return Math.round((c * 9 / 5) + 32);

}


// Display temperature based on selected unit.

function formatTemperature(temp) {

  if (unit === "F") {

    return `${toFahrenheit(temp)}°F`;

  }

  return `${Math.round(temp)}°C`;

}


// ==========================================
// 4. WEATHER EMOJI HELPER
// ==========================================

function getWeatherEmoji(condition) {

  const weatherEmojis = {

    sunny: "☀️",

    clear: "🌤️",

    cloudy: "☁️",

    "partly cloudy": "🌤️",

    "mostly sunny": "🌤️",

    rain: "🌧️",

    rainy: "🌧️",

    "light rain": "🌦️"

  };

  return weatherEmojis[condition.toLowerCase()] || "🌤️";

}


// ==========================================
// 5. RENDER CURRENT WEATHER
// ==========================================

function renderCurrent(data) {

  document.querySelector("#city-name").textContent =
    data.city;

  document.querySelector("#current-date").textContent =
    new Date(data.date).toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long"
    });

  document.querySelector("#condition").textContent =
    data.condition;

  document.querySelector("#current-icon").textContent =
    getWeatherEmoji(data.condition);

  document.querySelector("#temperature").textContent =
    unit === "F"
      ? toFahrenheit(data.temperature)
      : data.temperature;

  document.querySelector("#temperature-unit").textContent =
    unit === "F" ? "°F" : "°C";

  document.querySelector("#feels-like").textContent =
    formatTemperature(data.feelsLike);

  document.querySelector("#humidity").textContent =
    data.humidity;

  document.querySelector("#wind").textContent =
    data.wind;

  document.querySelector("#uv").textContent =
    data.uv;

}


// ==========================================
// 6. RENDER 7-DAY FORECAST
// ==========================================

function renderForecast(days) {

  // Clear previous forecast cards.

  forecastRow.innerHTML = "";

  // Create new cards using the weather data.

  days.forEach(function(day) {

    const weekday = new Date(day.date).toLocaleDateString(
      "en-IN",
      {
        weekday: "short"
      }
    );

    const card = document.createElement("article");

    card.className = "forecast-card";

    card.innerHTML = `

      <span class="forecast-day">
        ${weekday}
      </span>

      <span class="forecast-icon">
        ${getWeatherEmoji(day.condition)}
      </span>

      <strong class="forecast-high">
        ${formatTemperature(day.high)}
      </strong>

      <span class="forecast-low">
        ${formatTemperature(day.low)}
      </span>

      <span class="forecast-condition">
        ${day.condition}
      </span>

    `;

    forecastRow.appendChild(card);

  });

}


// ==========================================
// 7. RENDER COMPLETE DASHBOARD
// ==========================================

function renderDashboard() {

  renderCurrent(sampleWeather.current);

  renderForecast(sampleWeather.daily);

}


// ==========================================
// 8. CELSIUS / FAHRENHEIT TOGGLE
// ==========================================

unitToggle.addEventListener("click", function() {

  // Change the selected temperature unit.

  unit = unit === "C" ? "F" : "C";

  // Update the button text.

  unitToggle.textContent =
    unit === "C" ? "Switch to °F" : "Switch to °C";

  // Re-render all weather information.

  renderDashboard();

});


// ==========================================
// 9. CITY SEARCH FORM
// ==========================================

form.addEventListener("submit", function(event) {

  // Prevent page reload.

  event.preventDefault();

  // Read the city name.

  const cityName = cityInput.value.trim();

  // Check whether the input is empty.

  if (cityName === "") {

    note.textContent = "Please enter a city name!";

    return;

  }

  // Update only the displayed city name.
  // This is sample weather data, not live weather.

  sampleWeather.current.city = cityName;

  // Show updated dashboard.

  renderDashboard();

  // Display a message.

  note.textContent =
    `Showing sample weather data for ${cityName}.`;

  // Clear the search box.

  cityInput.value = "";

});


// ==========================================
// 10. INITIAL PAGE LOAD
// ==========================================

// Display weather when the page opens.

renderDashboard();
