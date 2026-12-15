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
import Loading from '../Loading';
import ErrorMessage from '../ErrorMessage';
import { useChartColors } from '../../hooks/useChartColors';
import { DEFAULT_CHART_PERIOD, type ChartPeriod } from '../../constants/chartPeriods';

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
    const [period, setPeriod] = useState<ChartPeriod>(DEFAULT_CHART_PERIOD);
    const { chartData, loading, error, refetch } = useCoinChartPoint(id, period)

    const labels = chartData?.map(point => formatChartLabel(point[0], period)) ?? []

    const colors = useChartColors()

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
                    title: (items) => {
                        const dataIndex = items[0]?.dataIndex;
                        const timestamp = dataIndex !== undefined
                            ? chartData?.[dataIndex]?.[0]
                            : undefined;

                        return timestamp !== undefined ? formatDateTime(timestamp) : '';
                    },
                    label: (item) => formatUSD(item.parsed.y),
                },
            },
        },
        scales: {
            x: {
                ticks: { color: colors.text, maxTicksLimit: 8, maxRotation: 0 },
                grid: { color: colors.grid },
            },
            y: {
                ticks: { color: colors.text, callback: (value) => formatUSD(Number(value)) },
                grid: { color: colors.grid },
            },
        },
    }

    if (!id) return <ErrorMessage message="Coin id is missing" />

    return (
        <section className="coin-chart flex flex-col gap-4 rounded-md">
            <CoinChartPeriod
                period={period}
                onPeriodChange={setPeriod}
            />

            {loading && <Loading />}
            {error && <ErrorMessage message={error} onRetry={refetch} />}

            {!loading && !error && <Line data={data} options={options} />}
        </section>
    );
}

export default CoinChart;