export default function FeelsLike({ actualTemperature, feelsLikeTemperature }: { actualTemperature: number, feelsLikeTemperature: number }) {
    
    const temperatureDifference = feelsLikeTemperature - actualTemperature;
    
    let description = "";
    if (temperatureDifference < 0) {
        description = "Feels color than the actual temperature.";
    } else if (temperatureDifference > 0) {
        description = "Feels warmer than the actual temperature.";
    } else {
        description = "Feels the same as the actual temperature.";
    }
    
    return (
        <div className="bg-gray-900 p-8 rounded-lg mb-3 shadow-2xl">
            <h2 className="text-2xl font-bold mb-4">Feels Like</h2>
            <p className="text-xl mb-2 font-bold">{feelsLikeTemperature} <span className="text-[16px]">°C</span></p>
            <p className="text-lg">{description}</p>
        </div>
    );
}