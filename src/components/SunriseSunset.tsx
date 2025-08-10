import moment from "moment";
import { FiSunset, FiSunrise } from "react-icons/fi";

export default function SunriseSunset({ sunrise, sunset }: { sunrise: number; sunset: number }) {
    return (
        <div className="bg-gray-900 p-8 rounded-lg mb-4 shadow-2xl">
            <h2 className="text-2xl font-bold mb-4">Sunrise and Sunset</h2>
            <div className="flex items-baseline justify-center">
                <FiSunrise className="mr-2" />
                <p className="text-lg mb-2">Sunrise: {moment.unix(sunrise).format("HH:mm")}</p>
            </div>
            <div className="flex items-baseline justify-center">
                <FiSunset className="mr-2" />
                <p className="text-lg">Sunset: {moment.unix(sunset).format("HH:mm")}</p>
            </div>
        </div>
    );
}