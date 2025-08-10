"use client";

import { Chart, ChartConfiguration } from "chart.js/auto";
import moment from "moment";
import { useEffect, useRef } from "react";

interface HourlyTemperatureEntry {
    time: number;
    temperature: number;
}

interface HourlyWeatherProps {
    hourlyTemperatureData: HourlyTemperatureEntry[];
}

export default function HourlyWeather({ hourlyTemperatureData }: HourlyWeatherProps) {

    const chartRef = useRef<HTMLCanvasElement | null>(null);
    const chartInstance = useRef<Chart | null>(null);

    useEffect(() => {
        const createChart = () => {
            const uniqueData = hourlyTemperatureData.reduce(
                (acc: { times: string[]; temperatures: number[] }, entry) => {
                    const time = moment.unix(entry.time).format("H A");
                    if (!acc.times.includes(time)) {
                        acc.times.push(time);
                        acc.temperatures.push(entry.temperature);
                    }
                    return acc;
                },
                { times: [], temperatures: [] }
            );

            const chartConfig: ChartConfiguration<'line', number[], string> = {
                type: "line",
                data: {
                    labels: uniqueData.times,
                    datasets: [
                        {
                            label: "Temperature (°C)",
                            data: uniqueData.temperatures,
                            fill: true,
                            borderColor: "rgb(75, 192, 192)",
                            tension: 0.5
                        }
                    ]
                }
            }

            if (chartInstance.current) {
                chartInstance.current.destroy();
            }

            const ctx = chartRef.current?.getContext("2d");
            if (!ctx) return;
            chartInstance.current = new Chart(ctx, chartConfig);
        }

        if (hourlyTemperatureData.length > 0) {
            createChart();
        }

    }, [hourlyTemperatureData])

    return (
        <div className="bg-gray-900 p-8 rounded-lg mb-8 shadow-2xl">
            <h2 className="text-2xl font-bold mb-4">Hourly Weather</h2>
            <canvas ref={chartRef} width="400" height="200"></canvas>
        </div>
    );
}