export default function About() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center p-6 transition-all duration-500 relative"
      style={{ backgroundImage: "url('https://source.unsplash.com/1600x900/?sky')" }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 dark:bg-black/60"></div>

      {/* Animated Clouds */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/clouds.png')] bg-repeat opacity-20 animate-clouds"></div>
      </div>

      {/* Animated Sun Rays (Light Mode) */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none hidden dark:hidden">
        <div className="absolute w-[500px] h-[500px] bg-gradient-to-tr from-yellow-400 to-transparent rounded-full opacity-20 blur-3xl animate-sunRays"></div>
      </div>

      {/* Twinkling Stars (Dark Mode) */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none hidden dark:block">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-70 animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl">
        {/* Animated Hero Section */}
        <h1 className="text-5xl font-extrabold text-white drop-shadow-lg mb-4 animate-fadeIn">
          About This Weather App
        </h1>
        <p className="text-lg text-gray-200 mb-8 animate-fadeIn delay-200">
          A simple yet powerful weather application built with React, Tailwind, and OpenWeather API. 
          Get real-time weather updates, 5-day forecasts, and dynamic visuals for an engaging experience.
        </p>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/30 dark:bg-gray-700/30 backdrop-blur-md p-6 rounded-lg shadow-lg hover:scale-105 transition-transform duration-300">
            <h2 className="text-xl font-bold text-white">🌍 Real-Time Weather</h2>
            <p className="text-gray-200 mt-2">
              Get current temperature, humidity, and wind speed for any city worldwide.
            </p>
          </div>
          <div className="bg-white/30 dark:bg-gray-700/30 backdrop-blur-md p-6 rounded-lg shadow-lg hover:scale-105 transition-transform duration-300">
            <h2 className="text-xl font-bold text-white">📅 5-Day Forecast</h2>
            <p className="text-gray-200 mt-2">
              Plan ahead with detailed 5-day forecasts including icons and feels-like temps.
            </p>
          </div>
          <div className="bg-white/30 dark:bg-gray-700/30 backdrop-blur-md p-6 rounded-lg shadow-lg hover:scale-105 transition-transform duration-300">
            <h2 className="text-xl font-bold text-white">🎨 Dynamic Visuals</h2>
            <p className="text-gray-200 mt-2">
              Enjoy animated backgrounds and a theme that adapts to different weather conditions.
            </p>
          </div>
        </div>

        {/* Project Info */}
        <div className="bg-white/30 dark:bg-gray-700/30 backdrop-blur-md p-6 rounded-lg shadow-lg mt-8">
          <h2 className="text-2xl font-bold text-white">Built With:</h2>
          <p className="text-gray-200 mt-2">
            React + Vite | Tailwind CSS | OpenWeather API | TypeScript
          </p>
        </div>
      </div>
    </div>
  );
}
