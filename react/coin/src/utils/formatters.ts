export const formatUSD = (n: number | null | undefined) => {
    if (n == null || !Number.isFinite(n)) return "—"
    if (n === 0) return "$0"

    if (Math.abs(n) >= 1) {
        return `$${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`
    }

    return `$${n.toLocaleString("en-US", {
        minimumSignificantDigits: 2,
        maximumSignificantDigits: 4,
    })}`
}

export const formatNumber = (n: number | null | undefined) => {
    return n == null || !Number.isFinite(n)
        ? "—"
        : n.toLocaleString("en-US", { maximumFractionDigits: 0 })
}

export const formatPercentage = (n: number | null | undefined) => {
    return n == null || !Number.isFinite(n) ? "—" : `${n.toFixed(2)}%`
}

export const formatDate = (s: string | null | undefined) => {
    return s ? new Date(s).toLocaleDateString("en-US") : "—"
}

export const formatChartLabel = (timestamp: number, days: number) => {
    const date = new Date(timestamp)

    if (days <= 1) {
        return date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
        })
    }

    if (days <= 90) {
        return date.toLocaleDateString("en-US", {
            day: "2-digit",
            month: "2-digit",
        })
    }

    return date.toLocaleDateString("en-US", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
    })
}

export const formatDateTime = (timestamp: number) =>
    new Date(timestamp).toLocaleString("en-US", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    })