import { useParams } from "react-router";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { useCoinDetails } from "../hooks/useCoinDetails";
import CoinHeader from "../components/coin-details/CoinHeader";
import CoinPrice from "../components/coin-details/CoinPrice";
import CoinStats from "../components/coin-details/CoinStats";
import CoinDescription from "../components/coin-details/CoinDescription";
import BackToCoinsLink from "../components/coin-details/BackToCoinsLink";
import CoinChart from "../components/coin-details/CoinChart";
import { useMemo } from "react";

function CoinDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const { coinDetails, loading, error, refetch } = useCoinDetails(id);

    const description = useMemo(() => {
        const rawHtml = coinDetails?.description?.en;
        if (!rawHtml) return "";

        const formattedHtml = rawHtml
            .replace(/<br\s*\/?>/gi, "\n")
            .replace(/<\/p>/gi, "\n\n");

        const parsedText =
            new DOMParser().parseFromString(formattedHtml, "text/html").body
                .textContent ?? "";

        return parsedText.replace(/\n{3,}/g, "\n\n").trim();
    }, [coinDetails?.description?.en]);

    const pageTitle = coinDetails
        ? `${coinDetails.name} (${coinDetails.symbol.toUpperCase()}) — Coin`
        : "Coin";

    if (!id) return <ErrorMessage message="Coin id is missing" />;

    return (
        <>
            <title>{pageTitle}</title>
            <section className="coin-details-page flex flex-col gap-4">
                {loading && <Loading />}
                {error && <ErrorMessage message={error} onRetry={refetch} />}
                {!loading && !error && coinDetails && (
                    <>
                        <CoinHeader coinDetails={coinDetails} />
                        <CoinPrice coinDetails={coinDetails} />
                        <CoinChart />
                        <CoinStats coinDetails={coinDetails} />
                        {description && (
                            <CoinDescription
                                key={coinDetails.id}
                                description={description}
                            />
                        )}
                    </>
                )}
                <BackToCoinsLink>&larr; Back to Coins List</BackToCoinsLink>
            </section>
        </>
    );
}

export default CoinDetailsPage;