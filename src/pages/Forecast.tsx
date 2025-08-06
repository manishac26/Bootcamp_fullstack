import { useState } from "react";

// Utility: Normalize City Name
const normalizeCityName = (name: string) => {
  return name
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[^\w\s]/gi, "")
    .toLowerCase();
};

export default function Forecast() {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [forecast, setForecast] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [listening, setListening] = useState(false);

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

  // Fetch 5-day forecast
  const fetchForecast = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const normalizedCity = normalizeCityName(city);
    setCity(normalizedCity);

    setError("");
    setForecast([]);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${normalizedCity}&units=metric&appid=${apiKey}`
      );
      const data = await response.json();

      if (data.cod !== "200") throw new Error(data.message || "City not found");

      const dailyForecast = data.list.filter((_: any, index: number) => index % 8 === 0);
      setForecast(dailyForecast);
      setSuggestions([]);
    } catch (err: any) {
      setError(err.message);
    }
  };

  // Voice Search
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
      setTimeout(() => fetchForecast(), 500);
    };

    recognition.start();
  };

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center p-6 transition-all duration-500 relative"
      style={{ backgroundImage: "url('https://source.unsplash.com/1600x900/?forecast')" }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 dark:bg-black/60"></div>

      {/* Animated Clouds */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/clouds.png')] bg-repeat opacity-20 animate-clouds"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-4xl font-extrabold text-white drop-shadow-lg mb-4">
          5-Day Weather Forecast
        </h1>

        {/* Search with Voice */}
        <form
          onSubmit={fetchForecast}
          className="flex flex-col items-center mb-6 relative transform transition-all duration-300 focus-within:scale-105"
        >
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

            {/* Voice Search Button */}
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

        {/* Error Message */}
        {error && <p className="text-red-400 font-semibold">{error}</p>}

        {/* Overlapping Forecast Cards */}
        <div className="flex mt-6 overflow-x-auto">
          {forecast.map((day: any, index: number) => (
            <div
              key={index}
              className={`bg-white/30 dark:bg-gray-700/30 backdrop-blur-md text-center p-4 rounded-lg shadow-md min-w-[220px] transition-transform duration-300
                ${index !== 0 ? "-ml-12" : ""} hover:translate-y-[-10px]`}
            >
              <h2 className="font-bold text-lg">
                {new Date(day.dt_txt).toLocaleDateString()}
              </h2>
              <img
                src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                alt={day.weather[0].description}
                className="mx-auto"
              />
              <p className="capitalize">{day.weather[0].description}</p>
              <h3 className="text-2xl font-bold">{Math.round(day.main.temp)}°C</h3>

              <div className="flex justify-around mt-3 text-sm text-white">
                <div>
                  <h4 className="font-bold">Humidity</h4>
                  <p>{day.main.humidity}%</p>
                </div>
                <div>
                  <h4 className="font-bold">Wind</h4>
                  <p>{day.wind.speed} m/s</p>
                </div>
                <div>
                  <h4 className="font-bold">Feels</h4>
                  <p>{day.main.feels_like}°C</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
