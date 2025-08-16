// require("dotenv").config();
import axios from "axios";

const dummyData = {
  coord: {
    lon: 72.8333,
    lat: 21.1667,
  },
  weather: [
    {
      id: 804,
      main: "Clouds",
      description: "overcast clouds",
      icon: "04d",
    },
  ],
  base: "stations",
  main: {
    temp: 29.86,
    feels_like: 36.86,
    temp_min: 29.86,
    temp_max: 29.86,
    pressure: 1002,
    humidity: 86,
    sea_level: 1002,
    grnd_level: 1001,
  },
  visibility: 10000,
  wind: {
    speed: 5.28,
    deg: 206,
    gust: 4.8,
  },
  clouds: {
    all: 98,
  },
  dt: 1755249453,
  sys: {
    country: "IN",
    sunrise: 1755218841,
    sunset: 1755265155,
  },
  timezone: 19800,
  id: 1255364,
  name: "Surat",
  cod: 200,
};

export const getWeatherData = (city) => {
  try {
    const weatherApiKey = process.env.REACT_APP_OPEN_WEATHER_APIKEY;
    // const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${weatherApiKey}&units=metric`;
    // const response = axios.get(weatherUrl);
    // console.log(response);

    return dummyData;
  } catch (e) {
    console.log(e);
  }
};
