interface WeatherCardProps {
  city: string;
  temperature: number;
  description: string;
  icon: string;
  unit: string;
  humidity?: number;
  wind?: number;
  feelsLike?: number;
}

export default function WeatherCard({
  city,
  temperature,
  description,
  icon,
  unit,
  humidity,
  wind,
  feelsLike,
}: WeatherCardProps) {
  const tempInCelsius = unit === "°C" ? temperature : ((temperature - 32) * 5) / 9;

  const getCardColor = () => {
    if (tempInCelsius < 15) return "bg-blue-400/30";
    if (tempInCelsius <= 30) return "bg-green-400/30";
    return "bg-red-400/30";
  };

  return (
    <div
      className={`${getCardColor()} backdrop-blur-md text-center p-14 rounded-3xl shadow-2xl mt-6 w-96 h-[450px] transition-transform transform hover:scale-105`}
    >
      <h2 className="text-4xl font-extrabold mb-6">{city}</h2>
      <img
        src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
        alt={description}
        className="mx-auto w-36 h-36"
      />
      <p className="capitalize text-lg mb-4">{description}</p>
      <h3 className="text-5xl font-bold mb-6">
        {Math.round(temperature)}{unit}
      </h3>

      <div className="grid grid-cols-2 gap-4 text-sm">
        {feelsLike !== undefined && (
          <p><span className="font-bold">Feels Like:</span> {Math.round(feelsLike)}{unit}</p>
        )}
        {humidity !== undefined && (
          <p><span className="font-bold">Humidity:</span> {humidity}%</p>
        )}
        {wind !== undefined && (
          <p><span className="font-bold">Wind:</span> {Math.round(wind)} km/h</p>
        )}
      </div>
    </div>
  );
}
