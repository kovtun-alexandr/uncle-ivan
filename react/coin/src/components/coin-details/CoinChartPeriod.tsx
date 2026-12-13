import type { ChangeEvent } from 'react';
import { CHART_PERIODS, isChartPeriod, type ChartPeriod } from '../../constants/chartPeriods';

interface CoinChartPeriodProps {
    period: ChartPeriod;
    onPeriodChange: (days: ChartPeriod) => void;
}

function CoinChartPeriod({ period, onPeriodChange }: CoinChartPeriodProps) {
    return (
        <fieldset className="flex items-center gap-2 border-none p-0">
            <legend className="sr-only">Select chart period</legend>

            {CHART_PERIODS.map(({ days, label }) => (
                <label key={days} className="cursor-pointer">
                    <input
                        type="radio"
                        name="period"
                        checked={period === days}
                        onChange={() => onPeriodChange(days)}
                        className="peer sr-only"
                    />

                    <span className="block rounded-lg border border-line px-3.5 py-2 text-sm text-muted transition-colors hover:bg-line/40 hover:text-heading peer-checked:border-blue-600 peer-checked:bg-blue-600 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-500">
                        {label}
                    </span>
                </label>
            ))}
        </fieldset>
    );
}

export default CoinChartPeriod;