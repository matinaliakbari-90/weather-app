import { FaWind } from "react-icons/fa";

export default function WindSpeed({ windSpeed }: { windSpeed: number }) {
    return (
        <div className="bg-gray-900 p-8 rounded-lg shadow-2xl">
            <h2 className="text-2xl font-bold mb-4">Wind Speed</h2>
            <div className="flex items-center justify-center">
                <FaWind className="mr-2" />
                <p className="text-lg">{windSpeed} m/s</p>
            </div>
        </div>
    );
}