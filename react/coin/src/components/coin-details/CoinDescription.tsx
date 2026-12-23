import { useEffect, useRef, useState } from "react";

function CoinDescription({ description }: { description: string }) {
    const [expanded, setExpanded] = useState(false);
    const [hasOverflow, setHasOverflow] = useState(false);

    const descriptionRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const element = descriptionRef.current;

        if (!element || expanded) return;

        const checkOverflow = () => {
            setHasOverflow(element.scrollHeight > element.clientHeight);
        };

        checkOverflow();

        const observer = new ResizeObserver(checkOverflow);
        observer.observe(element);

        return () => observer.disconnect();
    }, [description, expanded]);

    return (
        <div>
            <h2 className="mb-2 text-lg font-semibold">Description</h2>

            <p
                ref={descriptionRef}
                className={`whitespace-pre-line ${expanded ? "" : "line-clamp-6"}`}
            >
                {description}
            </p>

            {hasOverflow && (
                <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    className="mt-2 text-accent hover:underline cursor-pointer"
                >
                    {expanded ? "Show less" : "Show more"}
                </button>
            )}
        </div>
    );
}

export default CoinDescription;