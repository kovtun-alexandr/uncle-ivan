export const formatUSD = (n: number | null | undefined) =>
    n == null ? "—" : `$${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

export const formatNumber = (n: number | null | undefined) =>
    n == null ? "—" : n.toLocaleString("en-US", { maximumFractionDigits: 0 });

export const formatPercentage = (n: number | null | undefined) =>
    n == null ? "—" : `${n.toFixed(2)}%`;

export const formatDate = (s: string | null | undefined) =>
    s ? new Date(s).toLocaleDateString("uk-UA") : "—";