export const formatUSD = (n: number | null | undefined) => {
    if (n == null) return "—"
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
    return n == null ? "—" : n.toLocaleString("en-US", { maximumFractionDigits: 0 })
}

export const formatPercentage = (n: number | null | undefined) => {
    return n == null ? "—" : `${n.toFixed(2)}%`
}

export const formatDate = (s: string | null | undefined) => {
    return s ? new Date(s).toLocaleDateString("uk-UA") : "—"
}