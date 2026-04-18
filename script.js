const apiKey = "YOUR_API_KEY"; // 👈 yaha apni OpenWeather API key daalo

const btn = document.getElementById("btn");

btn.addEventListener("click", getWeather);

async function getWeather() {
  const city = document.getElementById("city").value.trim();

  if (city === "") {
    alert("Enter city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log(data); // debugging

    if (data.cod !== 200) {
      alert("City not found ❌");
      return;
    }

    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temp").innerText = `🌡 Temperature: ${data.main.temp}°C`;
    document.getElementById("desc").innerText = `🌥 ${data.weather[0].description}`;

  } catch (error) {
    alert("Error fetching weather");
    console.log(error);
  }
}

// ENTER key support
document.getElementById("city").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    getWeather();
  }
});

// Default load (Nagpur)
window.onload = () => {
  document.getElementById("city").value = "Nagpur";
  getWeather();
};