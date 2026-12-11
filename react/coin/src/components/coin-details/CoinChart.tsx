import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
} from 'chart.js';
import { useParams } from 'react-router';
import { useState } from 'react';
import { useCoinChartPoint } from '../../hooks/useCoinChartPoint';
import CoinChartPeriod from './CoinChartPeriod';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
);

function CoinChart() {
    const { id } = useParams<{ id: string }>()
    const [period, setPeriod] = useState(7) // Default to 7 days
    const { chartData, loading, error } = useCoinChartPoint(id!, period)

    const labels = chartData?.map(point => {
        const date = new Date(point[0]);
        return `${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`;
    }) || []

    const data = {
        labels: labels,
        datasets: [
            {
                label: 'Price',
                data: chartData?.map(point => point[1]) || [],
                borderColor: '#3861fb',
                borderWidth: 2,
                tension: 0.4,
            },
        ],
    }

    const options = {
        plugins: {
            legend: {
                display: false,
            },
        },
    }
    return (
        <section className="coin-chart flex flex-col gap-4 rounded-md">
            <CoinChartPeriod
                period={period}
                onPeriodChange={setPeriod}
            />

            {loading && <p>Loading chart...</p>}
            {error && <p>{error}</p>}

            {!loading && !error && <Line data={data} options={options} />}
        </section>
    );
}

export default CoinChart;