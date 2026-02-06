import { useState } from "react";
import "./App.css";
import cloud from './assets/cloud.png';
import rain from './assets/rain.png';
import snow from './assets/snow.png';
import clear from './assets/clear.png';
import Thunderstorm from './assets/Thunderstorm.png';
import mist from './assets/mist.png';
import smoke from './assets/smoke.png';
import haze from './assets/haze.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSearch } from '@fortawesome/free-solid-svg-icons'
import { message, Button } from 'antd';








function WeatherApp() {
  const [search, setsearch] = useState("");
  const [data, setData] = useState("");
  const [error, setError] = useState("");

  const API = "https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}"; 
  const API_KEY = "eb0770ba8a7980b6a217b37cfba20e18"; 



const handleInput = async (event) => {
  event.preventDefault();
setsearch(event.target.value);
// console.log(event.target.value);
  
    
};

const getWeather = async () => {
  if (!search.trim()) {
    message.error("Please enter a city name");
    return;
  }

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${API_KEY}&units=metric`
    );
    const jsonData = await res.json();

    if (jsonData.cod !== 200) {
      message.error("City not found");
      return;
    }

    setData(jsonData);
    message.success("Weather Loaded");
  } catch (err) {
    message.error("Network error");
  }
};


const getWeatherIcon = (type) => {
  switch (type) {
    case "Clouds": return cloud;
    case "Clear": return clear;
    case "Rain": return rain;
    case "Snow": return snow;
    case "Thunderstorm": return Thunderstorm;
    case "Mist": return mist;
    case "Haze": return haze;
    case "Smoke": return smoke;
    default: return cloud;
  }
};



  return (
   <div className="container">
   <div className="search-box">
  <input
    type="text"
    value={search}
    placeholder="Enter city..."
    onChange={handleInput}
  />
  <button onClick={getWeather}>
    <FontAwesomeIcon icon={faSearch} />
  </button>
</div>


  
     
      {data && data.weather && (
  <div className="weather-card shadow-lg">
    <h2 className="city">{data.name}</h2>

    <img
      src={getWeatherIcon(data.weather[0].main)}
      alt="weather"
      className="weather-icon"
    />

    <h1 className="temp">{Math.trunc(data.main.temp)}°C</h1>
    <p className="desc">{data.weather[0].description}</p>

    <div className="extra-info">
      <div>💧 Humidity: {data.main.humidity}%</div>
      <div>🌬 Wind: {data.wind.speed} km/h</div>
    </div>
  </div>
)}

       

   </div>
  );
}

export default WeatherApp;
