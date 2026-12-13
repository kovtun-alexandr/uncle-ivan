import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    type ChartOptions,
} from 'chart.js';
import { useParams } from 'react-router';
import { useState } from 'react';
import { useCoinChartPoint } from '../../hooks/useCoinChartPoint';
import CoinChartPeriod from './CoinChartPeriod';
import { formatChartLabel, formatDateTime, formatUSD } from '../../utils/formatters';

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

    const labels = chartData?.map(point => formatChartLabel(point[0], period)) ?? []

    const data = {
        labels: labels,
        datasets: [
            {
                label: 'Price',
                data: chartData?.map(point => point[1]) || [],
                borderColor: '#3861fb',
                borderWidth: 2,
                tension: 0.4,
                pointRadius: 0,
            },
        ],
    }

    const options: ChartOptions<'line'> = {
        interaction: { mode: 'index', intersect: false },
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    // у підказці показуємо повну дату і час
                    title: (items) =>
                        chartData ? formatDateTime(chartData[items[0].dataIndex][0]) : '',
                    label: (item) => formatUSD(item.parsed.y),
                },
            },
        },
        scales: {
            x: { ticks: { maxTicksLimit: 8, maxRotation: 0 } },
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