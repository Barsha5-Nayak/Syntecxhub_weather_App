const API_KEY = "670214b4b30c2bb8585ba27d20cf598e";

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");

const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const weatherDesc = document.getElementById("weather-desc");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weather-icon");

async function getWeather(city){

    try{

        const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);
        const data = await response.json();

        if(data.cod != 200){
            alert("City not found");
            return;
        }

        cityName.textContent = data.name;

        temperature.textContent =
        Math.round(data.main.temp) + "°C";

        weatherDesc.textContent =
        data.weather[0].description;

        humidity.textContent =
        data.main.humidity + "%";

        wind.textContent =
        data.wind.speed + " km/h";

        weatherIcon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    }catch(error){

        console.log(error);

    }

}

searchBtn.addEventListener("click",()=>{

    const city = cityInput.value.trim();

    if(city==="") return;

    getWeather(city);

});

cityInput.addEventListener("keydown",(e)=>{

    if(e.key==="Enter"){

        const city = cityInput.value.trim();

        if(city==="") return;

        getWeather(city);

    }

});