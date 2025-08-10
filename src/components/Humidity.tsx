export default function HumidityInfo({ humidity }: { humidity: number }) {

    let humidityDescription = "";
    if (humidity < 30) {
        humidityDescription = "Low humidity - Consider staying hydrated.";
    } else if (humidity > 70) {
        humidityDescription = "High humidity - Be prepared for moisture.";
    } else {
        humidityDescription = "Normal humidity levels.";
    }

    return (
        <div className="bg-gray-900 p-8 rounded-lg mb-3 shadow-2xl">
            <h2 className="text-2xl font-bold mb-4">Humidity</h2>
            <p className="text-xl mb-2 font-bold">{humidity}</p>
            <p className="text-lg">{humidityDescription}</p>
        </div>
    );
}