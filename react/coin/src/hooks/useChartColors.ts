import { useEffect, useState } from "react";

function readColors() {
    const style = getComputedStyle(document.documentElement);
    return {
        text: style.getPropertyValue("--text").trim(),
        grid: style.getPropertyValue("--border").trim(),
    };
}

export function useChartColors() {
    const [colors, setColors] = useState(readColors);

    useEffect(() => {
        const media = window.matchMedia("(prefers-color-scheme: dark)");
        const update = () => setColors(readColors());
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);

    return colors;
}