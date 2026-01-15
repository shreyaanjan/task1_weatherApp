import React, { useState } from "react";

const App = () => {
    const [search, setSearch] = useState("");
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState("");

    const API_KEY = "8b67dc217ab453a940a3b0e62ad8f4ba";

    const fetchWeather = async () => {
        if (!search) return;

        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${search}&units=metric&appid=${API_KEY}`
            );

            const data = await response.json();

            if (data.cod !== 200) {
                setError("City or ZIP code not found");
                setWeather(null);
            } else {
                setWeather(data);
                setError("");
            }
        } catch (err) {
            setError("Failed to fetch weather data");
        }
    };

    return (
        <div className="app">
            <div className="weather-container">
                <h2>Weather App</h2>
                <div className="search-bar">
                    <input type="text" placeholder="Search city or ZIP" value={search}
                        onChange={(e) => setSearch(e.target.value)} />
                    <button onClick={fetchWeather}>🔍</button>
                </div>
                {weather && (
                    <div className="weather-card">
                        <div className="weather-top">
                            <div>
                                <h1 className="temp">{Math.round(weather.main.temp)}°</h1>
                                <p className="condition">
                                    {weather.weather[0].description}
                                </p>
                            </div>
                            <img
                                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                                alt="weather icon"
                                className="weather-icon"
                            />
                        </div>
                        <p className="location">
                            {weather.name}, {weather.sys.country}
                        </p>
                        <div className="weather-info">
                            <div>
                                <span>Feels like</span>
                                <strong>{Math.round(weather.main.feels_like)}°</strong>
                            </div>
                            <div>
                                <span>Humidity</span>
                                <strong>{weather.main.humidity}%</strong>
                            </div>
                            <div>
                                <span>Wind</span>
                                <strong>{weather.wind.speed} m/s</strong>
                            </div>
                        </div>
                    </div>
                )}
                {error && <p className="error">{error}</p>}
            </div>
        </div>
    );
};

export default App;