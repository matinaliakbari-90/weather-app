"use client";

import FeelsLike from "@/components/FeelsLike";
import FiveDaysGraph from "@/components/FiveDays";
import HourlyWeather from "@/components/HourlyWeather";
import HumidityInfo from "@/components/Humidity";
import PressureInfo from "@/components/Pressure";
import RainInfo from "@/components/Rain";
import SunriseSunset from "@/components/SunriseSunset";
import VisibilityInfo from "@/components/Visibility";
import Weather from "@/components/Weather";
import WindSpeed from "@/components/WindSpeed";
import { useState } from "react";

interface CurrentWeatherType {
	name: string;
	dt: number;
	main: {
		temp: string;
		temp_max: string;
		temp_min: string;
		feels_like: number;
		humidity: number;
		pressure: number;
	};
	sys: {
		sunrise: number;
		sunset: number;
	};
	weather: Array<{
		description: string;
	}>;
	wind: {
		speed: number;
	}
	visibility: number;
	rain?: {
		"1h": number;
	};
}


export default function Home() {

	const [city, setCity] = useState("")
	const [currentWeather, setCurrentWeather] = useState<CurrentWeatherType | null>(null)
	const [forecastData, setForecastData] = useState(null)
	const [hourlyTemperatureData, setHourlyTemperatureData] = useState([])
	const [errorAlert, setErrorAlert] = useState<string | null>(null)

	const fetchWeatherData = async () => {
		const apiKey = "6d7c534954c6bc75a7ce16d8f2eb1108";
		const commonUrl = `https://api.openweathermap.org/data/2.5/`;
		const weatherUrl = `${commonUrl}/weather?q=${city}&appid=${apiKey}&units=metric`;
		const forecastUrl = `${commonUrl}/forecast?q=${city}&appid=${apiKey}&units=metric`;

		try {
			const [weatherResponse, forecastResponse, hourlyResponse] = await Promise.all([
				fetch(weatherUrl),
				fetch(forecastUrl),
				fetch(forecastUrl),
			]);

			if (weatherResponse.ok && forecastResponse.ok && hourlyResponse.ok) {
				const weatherData = await weatherResponse.json();
				setCurrentWeather(weatherData);

				const forecastData = await forecastResponse.json();
				setForecastData(forecastData.list.slice(0, 5 * 8));

				const hourlyData = await hourlyResponse.json();

				const hourlyTemperatureData = hourlyData.list.map((hourlyEntry: { dt: string; main: { temp: string; }; }) => ({
					time: hourlyEntry.dt,
					temperature: hourlyEntry.main.temp,
				}))
				setHourlyTemperatureData(hourlyTemperatureData);

				setErrorAlert(null);

			} else {
				setErrorAlert("Invalid city name. Please try again.");
			}

		} catch (error) {
			console.error("Error fetching weather data:", error);
			setErrorAlert("An error occurred while fetching weather data. Please try again later.");
		}
	}

	return (
		<div className="bg-gray-800 text-white pt-4">
			<div className="max-w-7xl mx-auto min-h-screen flex flex-col items-center justify-center p-4">
				<main className="text-center flex-1 w-full">
					<h1 className="text-2xl md:text-4xl font-bold mb-8 text-gray-200">
						Welcome to the Weather App!
					</h1>

					<div className="flex items-center justify-center mb-8">
						<input value={city} onChange={(e) => setCity(e.target.value)} className="px-4 py-3.5 mr-4 bg-gray-700 text-white rounded w-full max-w-2xl outline-0 focus:ring-3 focus:ring-gray-500 transition-all duration-400" type="text" placeholder="Entry city or country name" />

						<button onClick={fetchWeatherData} className="px-4 py-3.5 bg-blue-700 hover:bg-blue-800 transition-colors text-white rounded cursor-pointer">
							Search
						</button>
					</div>

					{errorAlert && <div className="text-red-500 mb-4">{errorAlert}</div>}

					{currentWeather && forecastData && hourlyTemperatureData.length > 0 && (
						<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
							<div className="md:col-span-2">
								<Weather currentWeather={currentWeather} />
							</div>
							<div className="md:col-span-1">
								<SunriseSunset
									sunrise={currentWeather.sys.sunrise}
									sunset={currentWeather.sys.sunset}
								/>
								<WindSpeed WindSpeed={currentWeather.wind.speed} />
							</div>
							<div className="md:col-span-2">
								<HourlyWeather hourlyTemperatureData={hourlyTemperatureData} />
							</div>
							<div className="md:col-span-1">
								<FeelsLike
									actualTemperature={Number(currentWeather.main.temp)}
									feelsLikeTemperature={currentWeather.main.feels_like}
								/>
								<HumidityInfo humidity={currentWeather.main.humidity} />
								<VisibilityInfo visibility={currentWeather.visibility} />
							</div>
							<div className="md:col-span-2">
								<FiveDaysGraph forecastData={forecastData} />
							</div>
							<div className="md:col-span-1">
								<PressureInfo pressure={currentWeather.main.pressure} />
								<RainInfo rainVolume={currentWeather.rain?.["1h"] || 0} />
							</div>
						</div>
					)}
				</main>
			</div>
		</div>
	);
}
