
const cityInput = document.querySelector('.city-input');
const searchBtn = document.querySelector('.search-btn');
const searchCitySection = document.querySelector('.search-btn');
const weatherInfoSection = document.querySelector('.search-btn');
const countryTxt = document.querySelector('.country-txt');
const tempTxt = document.querySelector('.temp-txt');
const conditionTxt = document.querySelector('.condition-txt');
const humidityValueTxt = document.querySelector('.humidity-value-txt');
const windValueTxt = document.querySelector('.wind-value-txt');
const weatherSummaryImg = document.querySelector('.weather-summary-img');
const currentDataTxt = document.querySelector('.current-data-txt');


const apiKey = '5cb841e918a9f906ed6d9270d2587901'


searchBtn.addEventListener('click', () => {
    if (cityInput.value.trim() !== '') {
        updateWeatherInfo(cityInput.value);
        cityInput.value = '';
        cityInput.blur();
    }
});


cityInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && cityInput.value.trim() !== '') {
        updateWeatherInfo(cityInput.value);
        cityInput.value = '';
        cityInput.blur();
    }
});

async function getFetchData(endPoint, city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&units=metric&appid=${apiKey}`;
    const response = await fetch(apiUrl);
    return response.json();
}

function getWeatherIcon(id) {
    if (id <= 232) return 'images/thunderstorm.png';
    if (id <= 321) return 'images/drizzle.png';
    if (id <= 531) return 'images/rain.png';
    if (id <= 622) return 'images/snow.png';
    if (id <= 781) return 'images/mist.png';
    if (id === 800) return 'images/cloudsun.png';
    if (id <= 804) return 'images/cloud.png';
    else return 'images/cloudy.png';
}
 
function getCurrentDate() {
    const currentDate = new Date();

    const options = {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
    };
    
    return currentDate.toLocaleDateString('en-US', options);
}
currentDataTxt.textContent =  getCurrentDate();
console.log(getCurrentDate());

async function updateWeatherInfo(city) {
    const weatherData = await getFetchData('weather', city);

async function updateForecastsInfo(city) {
    const forecastsData = await getFetchData('forecast', city);
    const forecastContainer = document.querySelector('.forecast-item-container');


    const dailyForecasts = forecastsData.list.filter(forecast =>
        forecast.dt_txt.includes('12:00:00')
    );


    forecastContainer.innerHTML = '';


    dailyForecasts.slice(0, 4).forEach(forecast => {
        const date = new Date(forecast.dt_txt);
        const day = date.toLocaleDateString('en-US', { weekday: 'short', day: '2-digit', month: 'short' });
        const temp = Math.round(forecast.main.temp);
        const weatherId = forecast.weather[0].id;
        const weatherIcon = getWeatherIcon(weatherId);

        const forecastItem = document.createElement('div');
        forecastItem.classList.add('forecast-item');

        forecastItem.innerHTML = `
            <h5 class="forecast-item-date regular-txt">${day}</h5>
            <img src="${weatherIcon}" alt="weather icon">
            <h5 class="forecast-item-temp">${temp}°C</h5>
        `;

        forecastContainer.appendChild(forecastItem);
    });
}

    if (weatherData.cod !== 200) {
        alert('City not found');
        return;
    }

    console.log(weatherData);
    const {
        name: country,
        main: { temp, humidity },
        weather: [{ id, main }],
        wind: { speed }
    } = weatherData
    countryTxt.textContent = country
    tempTxt.textContent = Math.round(temp) + '°C'
    conditionTxt.textContent = main
    humidityValueTxt.textContent = humidity + '%'
    windValueTxt.textContent = speed + ' M/s '
    
    updateForecastsInfo(city);

    const weatherSummaryImg = document.querySelectorAll('.weather-summary-img');
    weatherSummaryImg[0].src = getWeatherIcon(weatherData.weather[0].id);
 
}



