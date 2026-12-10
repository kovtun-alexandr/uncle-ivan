import type { ChangeEvent } from 'react';

interface CoinChartPeriodProps {
    period: number;
    onPeriodChange: (period: number) => void;
}

const periods = [
    { label: '24H', value: 1 },
    { label: '7D', value: 7 },
    { label: '30D', value: 30 },
    { label: '90D', value: 90 },
    { label: '1Y', value: 365 },
];

function CoinChartPeriod({ period, onPeriodChange }: CoinChartPeriodProps) {
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        onPeriodChange(Number(event.target.value));
    };

    return (
        <fieldset className="flex items-center gap-2 border-none p-0">
            <legend className="sr-only">Select chart period</legend>

            {periods.map(({ label, value }) => (
                <label key={value} className="cursor-pointer">
                    <input
                        type="radio"
                        name="chart-period"
                        value={value}
                        checked={period === value}
                        onChange={handleChange}
                        className="peer sr-only"
                    />

                    <span className="block rounded-lg bg-neutral-800 px-3.5 py-2 text-sm text-neutral-200 transition-colors hover:bg-neutral-700 peer-checked:bg-blue-600 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-500">
                        {label}
                    </span>
                </label>
            ))}
        </fieldset>
    );
}

export default CoinChartPeriod;