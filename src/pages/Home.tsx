import { useState } from "react";
import WeatherCard from "../components/WeatherCard";

// Normalize city names
const normalizeCityName = (name: string) => {
  return name
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[^\w\s]/gi, "")
    .toLowerCase();
};

// Dynamic greeting based on time of day
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning! Start Your Day with the Weather";
  if (hour < 18) return "Good Afternoon! Here's Your Weather Update";
  return "Good Evening! Check the Weather Before You Head Out";
};

export default function Home() {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState("");
  const [listening, setListening] = useState(false);
  const [isCelsius, setIsCelsius] = useState(true);

  const apiKey = "8482255932d4531fbae24307a2b93d57";

  // Fetch city suggestions
  const fetchCitySuggestions = async (query: string) => {
    if (!query) {
      setSuggestions([]);
      return;
    }
    try {
      const response = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${apiKey}`
      );
      const data = await response.json();
      setSuggestions(data);
    } catch {
      setSuggestions([]);
    }
  };

  // Fetch weather
  const fetchWeather = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const normalizedCity = normalizeCityName(city);
    setCity(normalizedCity);
    setError("");
    setWeather(null);

    try {
      const units = isCelsius ? "metric" : "imperial";
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${normalizedCity}&units=${units}&appid=${apiKey}`
      );
      const data = await response.json();

      if (data.cod !== 200) throw new Error(data.message || "City not found");

      setWeather({
        city: data.name,
        temperature: data.main.temp,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        humidity: data.main.humidity,
        wind: data.wind.speed,
        feelsLike: data.main.feels_like,
      });
      setSuggestions([]);
    } catch (err: any) {
      setError(err.message);
    }
  };

  // Voice search
  const startVoiceSearch = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice search not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);

    recognition.onresult = (event: any) => {
      const spokenCity = normalizeCityName(event.results[0][0].transcript);
      setCity(spokenCity);
      fetchCitySuggestions(spokenCity);
      setTimeout(() => fetchWeather(), 500);
    };

    recognition.start();
  };

  // Generate weather tip
  const getWeatherTip = (temp: number, desc: string) => {
    const tempInCelsius = isCelsius ? temp : ((temp - 32) * 5) / 9;
    const lowerDesc = desc.toLowerCase();

    if (lowerDesc.includes("rain")) return "It's rainy! Don't forget your umbrella. ☔";
    if (lowerDesc.includes("snow")) return "Snowy weather! Stay warm and drive safely. ❄️";
    if (tempInCelsius < 10) return "It's quite cold! Wear a jacket. 🧥";
    if (tempInCelsius >= 10 && tempInCelsius <= 25) return "Nice weather! Perfect for outdoor activities. 🌤️";
    if (tempInCelsius > 25 && tempInCelsius <= 35) return "It's warm! Stay hydrated. 🥤";
    if (tempInCelsius > 35) return "Extreme heat! Avoid staying outside for long. 🔥";
    return "Have a great day!";
  };

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center p-6 transition-all duration-500 relative"
      style={{ backgroundImage: "url('https://source.unsplash.com/1600x900/?weather')" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40 dark:bg-black/60"></div>

      {/* Moving clouds */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/clouds.png')] bg-repeat opacity-20 animate-clouds"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Dynamic Gradient Heading */}
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400 drop-shadow-lg mb-6 text-center">
          {getGreeting()}
        </h1>

        {/* Search */}
        <form onSubmit={fetchWeather} className="flex flex-col items-center mb-6 relative">
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="Enter city"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                fetchCitySuggestions(e.target.value);
              }}
              className="border-none focus:outline-none text-black p-2 rounded-lg w-64 shadow-lg"
            />
            <button
              type="button"
              onClick={startVoiceSearch}
              className={`px-4 py-2 rounded-lg font-semibold text-white ${
                listening ? "bg-red-500" : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {listening ? "Listening..." : "🎤 Speak"}
            </button>
          </div>

          {suggestions.length > 0 && (
            <ul className="absolute top-12 bg-white text-black w-64 rounded shadow-lg z-10">
              {suggestions.map((s, index) => (
                <li
                  key={index}
                  onClick={() => {
                    setCity(s.name);
                    setSuggestions([]);
                  }}
                  className="p-2 hover:bg-gray-200 cursor-pointer"
                >
                  {s.name}, {s.country}
                </li>
              ))}
            </ul>
          )}

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition mt-4 shadow-lg"
          >
            Search
          </button>
        </form>

        {/* Celsius / Fahrenheit toggle */}
        <button
          onClick={() => {
            setIsCelsius(!isCelsius);
            if (weather) fetchWeather();
          }}
          className="bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-lg mt-4 shadow-lg"
        >
          {isCelsius ? "Switch to °F" : "Switch to °C"}
        </button>

        {error && <p className="text-red-400 font-semibold mt-4">{error}</p>}

        {weather && (
          <>
            <WeatherCard
              city={weather.city}
              temperature={weather.temperature}
              description={weather.description}
              icon={weather.icon}
              unit={isCelsius ? "°C" : "°F"}
              humidity={weather.humidity}
              wind={weather.wind}
              feelsLike={weather.feelsLike}
            />
            <p className="text-lg font-medium italic mt-4 text-white">
              {getWeatherTip(weather.temperature, weather.description)}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
