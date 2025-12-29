'use client'
import { ForecastType, ForecastListType } from "@/types/weather"
import { useEffect, useState } from 'react';

type ForecastDisplayProps = {
  forecast: ForecastType,
  loading: boolean,
}

function useIsSmallScreen() {
  const [isSmall, setIsSmall] = useState(false);

  useEffect(() => {
    const checkSize = () => setIsSmall(window.innerWidth < 640);
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  return isSmall;
}

function getWeatherIconPath(iconCode: string): string {
  // OpenWeatherMap icon codes to local SVG mapping
  const iconMap: { [key: string]: string } = {
    '01d': '/weather/sun.svg',           // clear sky day
    '01n': '/weather/moon.svg',          // clear sky night
    '02d': '/weather/cloud-sun.svg',     // few clouds day
    '02n': '/weather/cloud-moon.svg',    // few clouds night
    '03d': '/weather/cloud-sun.svg',     // scattered clouds day
    '03n': '/weather/cloud-moon.svg',    // scattered clouds night
    '04d': '/weather/cloud-sun.svg',     // broken clouds day
    '04n': '/weather/cloud-moon.svg',    // broken clouds night
    '09d': '/weather/drizzle-sun.svg',   // shower rain day
    '09n': '/weather/drizzle-moon.svg',  // shower rain night
    '10d': '/weather/rain-sun.svg',      // rain day
    '10n': '/weather/rain-moon.svg',     // rain night
    '11d': '/weather/lightning-sun.svg', // thunderstorm day
    '11n': '/weather/lightning-moon.svg',// thunderstorm night
    '13d': '/weather/snow-sun.svg',      // snow day
    '13n': '/weather/snow-moon.svg',     // snow night
    '50d': '/weather/fog-sun.svg',       // mist day
    '50n': '/weather/fog-moon.svg',      // mist night
  };
  return iconMap[iconCode] || '/weather/sun.svg';
}

export default function ForecastDisplay({
  forecast,
  loading
}: ForecastDisplayProps) {
  const isSmallScreen = useIsSmallScreen();
  const now = new Date();
  const todayStr = now.toDateString();
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const tomorrowStr = tomorrow.toDateString();

  return (
    <>
      {!loading && (
        <div className="w-full overflow-x-auto pb-2">
          <div className="relative grid grid-flow-col auto-cols-min gap-2 sm:gap-3 px-1">
            {forecast?.list.map((weather: ForecastListType, index: number) => {
              const dateStr = weather.jst_dt_txt?.split(' ')[0]; // e.g., "2025/07/01"
              const timeStr = weather.jst_dt_txt?.split(' ')[1]; // e.g., "12:00:00"

              if (!dateStr || !timeStr) return null;

              const [year, month, day] = dateStr.split('/').map(Number);
              const forecastDateObj = new Date(year, month - 1, day);
              const forecastDateStr = forecastDateObj.toDateString();

              if (
                forecastDateStr !== todayStr &&
                forecastDateStr !== tomorrowStr
              ) return null;

              const temp = isSmallScreen
                ? Math.round(weather.main.temp)
                : weather.main.temp.toFixed(1);

              const iconCode = weather.weather[0].icon;
              const iconPath = getWeatherIconPath(iconCode);

              return (
                <div
                  key={`Weather${index}`}
                  className="flex flex-col items-center min-w-[80px] sm:min-w-[100px] font-light"
                >
                  <div className="text-base sm:text-lg text-gray-700 py-2 border-b border-gray-200 w-full text-center tracking-wide">
                    {timeStr.split(':')[0]}時
                  </div>
                  <div className="py-3 sm:py-4 border-b border-gray-200 w-full flex items-center justify-center">
                    <div className="border-2 border-blue-300 rounded-lg p-3">
                      <img
                        src={iconPath}
                        alt={weather.weather[0].description}
                        className="w-12 h-12 sm:w-16 sm:h-16"
                      />
                    </div>
                  </div>
                  <div className="py-3 sm:py-4 w-full text-center">
                    <div className="text-lg sm:text-xl text-gray-700 tracking-wide">
                      {temp}°C
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
