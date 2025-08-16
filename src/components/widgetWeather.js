import { Box, Typography } from "@mui/material";
import { getWeatherData } from "../services/weather.service";
import { useEffect, useState } from "react";

export default function WidgetWeather() {
  const [weatherData, setWeatherData] = useState({});

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await getWeatherData("Surat");

        const releventData = {
          city: response.name,
          mainWeather: response.weather[0].main,
          temp: response.main.temp,
          feelsLike: response.main.feels_like,
          humidity: response.main.humidity,
          windSpeed: response.wind.speed,
          icon: response.weather[0].icon,
        };
        setWeatherData(releventData);
      } catch (error) {
        console.error("Error fetching weather:", error);
      }
    };

    fetchWeather();
  }, []);

  console.log(weatherData);

  return (
    <Box
      sx={{
        minHeight: "220px",
        width: "420px",
        backgroundColor: "rgba(33, 33, 33, 0.9)",
        borderRadius: "12px",
        p: 3,
        backgroundImage: `
          linear-gradient(
            to bottom right,
            rgba(33, 33, 33, 0.8),
            rgba(50, 50, 50, 0.9)
          )`,
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
          color: "white",
        }}
      >
        <Box sx={{ width: "48%" }}>
          <Box sx={{ mb: 2 }}>
            <Typography
              variant="subtitle2"
              sx={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "0.8rem" }}
            >
              City
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: "600", mt: 0.5 }}>
              {weatherData.city || "—"}
            </Typography>
          </Box>

          <Box sx={{ mb: 2 }}>
            <Typography
              variant="subtitle2"
              sx={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "0.8rem" }}
            >
              Temperature
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: "700", mt: 0.5 }}>
              {weatherData.temp ? `${weatherData.temp}°C` : "—"}
            </Typography>
          </Box>

          <Box>
            <Typography
              variant="subtitle2"
              sx={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "0.8rem" }}
            >
              Feels Like
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: "600", mt: 0.5 }}>
              {weatherData.feelsLike ? `${weatherData.feelsLike}°C` : "—"}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ width: "48%" }}>
          <Box sx={{ mb: 2 }}>
            <Typography
              variant="subtitle2"
              sx={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "0.8rem" }}
            >
              Conditions
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", mt: 0.5 }}>
              {weatherData.mainWeather && (
                <Box
                  component="img"
                  src={`https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`}
                  sx={{ width: 40, height: 40, mr: 1 }}
                />
              )}
              <Typography variant="h6" sx={{ fontWeight: "600" }}>
                {weatherData.mainWeather || "—"}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ mb: 2 }}>
            <Typography
              variant="subtitle2"
              sx={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "0.8rem" }}
            >
              Wind Speed
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: "600", mt: 0.5 }}>
              {weatherData.windSpeed ? `${weatherData.windSpeed} m/s` : "—"}
            </Typography>
          </Box>

          <Box>
            <Typography
              variant="subtitle2"
              sx={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "0.8rem" }}
            >
              Humidity
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: "600", mt: 0.5 }}>
              {weatherData.humidity ? `${weatherData.humidity}%` : "—"}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
