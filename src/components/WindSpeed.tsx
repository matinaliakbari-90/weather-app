import { FaWind } from "react-icons/fa";

export default function WindSpeed({ WindSpeed }: { WindSpeed: number }) {
    return (
        <div className="bg-gray-900 p-8 rounded-lg shadow-2xl">
            <h2 className="text-2xl font-bold mb-4">Wind Speed</h2>
            <div className="flex items-center justify-center">
                <FaWind className="mr-2" />
                <p className="text-lg">{WindSpeed} m/s</p>
            </div>
        </div>
    );
}