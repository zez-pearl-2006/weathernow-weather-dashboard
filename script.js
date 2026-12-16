const cityWeather = {
  chennai: { name: "Chennai, India", temp: 29, feels: 32, condition: "Partly cloudy", icon: "🌤️", humidity: "72%", wind: "14 km/h", uv: "6 · High" },
  salem: { name: "Salem, India", temp: 28, feels: 30, condition: "Mostly sunny", icon: "☀️", humidity: "61%", wind: "10 km/h", uv: "7 · High" },
  bengaluru: { name: "Bengaluru, India", temp: 24, feels: 25, condition: "Cloudy", icon: "☁️", humidity: "68%", wind: "12 km/h", uv: "4 · Moderate" },
  mumbai: { name: "Mumbai, India", temp: 30, feels: 33, condition: "Sunny", icon: "☀️", humidity: "66%", wind: "16 km/h", uv: "8 · Very high" },
  delhi: { name: "Delhi, India", temp: 21, feels: 20, condition: "Clear", icon: "🌤️", humidity: "48%", wind: "8 km/h", uv: "3 · Moderate" }
};

const forecastSets = {
  chennai: [["Tue","☀️",31,24,"Sunny"],["Wed","🌤️",30,24,"Partly cloudy"],["Thu","🌦️",29,23,"Light rain"],["Fri","⛅",30,24,"Cloudy"],["Sat","☀️",32,25,"Sunny"],["Sun","🌤️",31,24,"Partly cloudy"],["Mon","🌧️",28,23,"Rain"]],
  salem: [["Tue","☀️",30,21,"Sunny"],["Wed","🌤️",29,21,"Partly cloudy"],["Thu","☀️",31,20,"Sunny"],["Fri","⛅",29,20,"Cloudy"],["Sat","☀️",30,21,"Sunny"],["Sun","🌤️",29,20,"Partly cloudy"],["Mon","🌦️",28,20,"Light rain"]],
  bengaluru: [["Tue","⛅",25,18,"Cloudy"],["Wed","🌤️",26,18,"Partly cloudy"],["Thu","🌦️",24,18,"Light rain"],["Fri","☁️",24,17,"Cloudy"],["Sat","☀️",26,18,"Sunny"],["Sun","🌤️",25,18,"Partly cloudy"],["Mon","🌦️",24,17,"Light rain"]],
  mumbai: [["Tue","☀️",31,24,"Sunny"],["Wed","☀️",32,24,"Sunny"],["Thu","🌤️",31,25,"Partly cloudy"],["Fri","☀️",32,24,"Sunny"],["Sat","🌤️",31,24,"Partly cloudy"],["Sun","☀️",32,25,"Sunny"],["Mon","⛅",30,24,"Cloudy"]],
  delhi: [["Tue","🌤️",22,11,"Clear"],["Wed","☀️",23,12,"Sunny"],["Thu","⛅",21,11,"Cloudy"],["Fri","🌤️",22,10,"Partly cloudy"],["Sat","☀️",23,11,"Sunny"],["Sun","🌤️",22,10,"Partly cloudy"],["Mon","☁️",20,10,"Cloudy"]]
};

const form = document.querySelector("#search-form");
const cityInput = document.querySelector("#city-input");
const note = document.querySelector("#search-note");

function renderForecast(cityKey) {
  const forecastRow = document.querySelector("#forecast-row");
  forecastRow.replaceChildren();
  forecastSets[cityKey].forEach(([day, icon, high, low, condition]) => {
    const card = document.createElement("article");
    card.className = "forecast-card";
    const values = [
      ["span", "forecast-day", day],
      ["span", "forecast-icon", icon],
      ["strong", "forecast-high", `${high}°`],
      ["span", "forecast-low", `${low}°`],
      ["span", "forecast-condition", condition]
    ];
    values.forEach(([tag, className, value]) => {
      const element = document.createElement(tag);
      element.className = className;
      element.textContent = value;
      card.append(element);
    });
    forecastRow.append(card);
  });
}

function showWeather(cityKey) {
  const weather = cityWeather[cityKey];
  document.querySelector("#city-name").textContent = weather.name;
  document.querySelector("#temperature").textContent = weather.temp;
  document.querySelector("#feels-like").textContent = `${weather.feels}°`;
  document.querySelector("#condition").textContent = weather.condition;
  document.querySelector("#current-icon").textContent = weather.icon;
  document.querySelector("#humidity").textContent = weather.humidity;
  document.querySelector("#wind").textContent = weather.wind;
  document.querySelector("#uv").textContent = weather.uv;
  renderForecast(cityKey);
  note.textContent = "Showing example weather data for this city.";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const cityKey = cityInput.value.trim().toLowerCase();
  if (cityWeather[cityKey]) {
    showWeather(cityKey);
  } else {
    note.textContent = "City not in this demo yet. Try Chennai, Salem, Bengaluru, Mumbai or Delhi.";
  }
});
