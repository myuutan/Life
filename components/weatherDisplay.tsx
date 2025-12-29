'use client'
import WeatherIcon from "@/components/weatherIcon"
import {WeatherType} from "@/types/weather"

type WeatherDisplayProps = {
  weather: WeatherType,
  city: string,
  loading: boolean,
}

export default function WeatherDisplay({
  weather, city, loading

}:WeatherDisplayProps){
  const iconCode = weather.weather?.[0]?.icon;
  console.log("🧭 iconCode in WeatherDisplay:", iconCode);
    return (
        <>
        { loading || 
          (
          <>
            {
              weather && (
                <>

              <div className="flex justify-center mb-8">
                <WeatherIcon code = {iconCode} />
              </div>

              <div className="flex flex-col items-center gap-2 mb-8">
                <p className="text-3xl sm:text-4xl font-light text-gray-800 tracking-wide">{city}</p>
                <p className="text-base sm:text-lg font-light text-gray-600 tracking-widest uppercase">{weather.weather[0].main}</p>
              </div>

              <p className="text-7xl sm:text-8xl font-extralight text-center text-gray-800 tracking-tighter">{Math.round(weather.main.feels_like)}&#176;</p>
                
                </>
              )
            }
          </>
          )
        }
        </>
    )
}