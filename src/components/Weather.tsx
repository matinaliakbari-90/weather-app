import moment from "moment";
import { FaCloud, FaCloudRain, FaSmog, FaSnowflake, FaSun, FaWind } from "react-icons/fa";
import { BsFillCloudsFill } from "react-icons/bs";
import { RiMistFill } from "react-icons/ri";
import { GiSmokeBomb } from "react-icons/gi";
import { GiDustCloud } from "react-icons/gi";

interface CurrentWeatherPropsType {
    name: string;
    dt: number;
    main: {
        temp: string;
        temp_max: string;
        temp_min: string;
    }
    weather: Array<{
        description: string;
    }>;
}

export default function Weather({ currentWeather }: { currentWeather: CurrentWeatherPropsType }) {

    const formatDateTime = (timestamp: number) => {
        return moment.unix(timestamp).format("MMMM D, ddd HH:mm");
    }

    const getWeatherIcon = (weatherDescription: string) => {
        switch (weatherDescription.toLowerCase()) {
            case "clear sky":
                return <FaSun />;
            case "few clouds":
                return <BsFillCloudsFill />;
            case "scattered clouds":
                return <BsFillCloudsFill />;
            case "broken clouds":
                return <FaCloud />;
            case "shower rain":
                return <FaCloudRain />;
            case "rain":
                return <FaCloudRain />;
            case "snow":
                return <FaSnowflake />;
            case "mist":
                return <RiMistFill />;
            case "smoke":
                return <GiSmokeBomb />;
            case "haze":
                return <RiMistFill />;
            case "dust":
                return <GiDustCloud />;
            case "fog":
                return <RiMistFill />;
            case "sand":
                return <GiDustCloud />;
            case "ash":
                return <GiDustCloud />;
            case "squall":
                return <FaWind />;
            case "tornado":
                return <FaSmog />;
            default:
                return null;
        }
    }

    return (
        <div className="bg-gray-900 p-8 rounded-lg shadow-2xl">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold mb-2">{currentWeather.name}</h2>
                    <p className="text-lg mb-2">
                        {moment.unix(currentWeather.dt).format("dddd")}
                    </p>
                </div>
                <p className="text-lg mb-2">{formatDateTime(currentWeather.dt)}</p>
            </div>

            <p className="text-5xl mb-4 mt-4 font-bold">
                {currentWeather.main.temp} <span className="text-4xl">°C</span>
            </p>

            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                    {getWeatherIcon(currentWeather.weather[0].description)}
                    <p className="text-lg ml-2">
                        {currentWeather.weather[0].description}
                    </p>
                </div>
                <div>
                    <p className="text-sm">High: {currentWeather.main.temp_max} <span className="text-[12px]">°C</span></p>
                    <p className="text-sm">Low: {currentWeather.main.temp_min} <span className="text-[12px]">°C</span></p>
                </div>
            </div>
        </div>
    );
}