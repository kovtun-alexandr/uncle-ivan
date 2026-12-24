import { CHART_PERIODS, type ChartPeriod } from '../../constants/chartPeriods';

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

                    <span className="block rounded-lg border border-line px-3.5 py-2 text-sm text-muted transition-colors hover:bg-line/40 hover:text-heading peer-checked:border-accent peer-checked:bg-accent peer-checked:text-white dark:peer-checked:text-slate-950 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                        {label}
                    </span>
                </label>
            ))}
        </fieldset>
    );
}

export default CoinChartPeriod;