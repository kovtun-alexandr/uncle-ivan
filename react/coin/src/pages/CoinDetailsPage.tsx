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

function CoinDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const { coinDetails, loading, error, refetch } = useCoinDetails(id!);
    const description = coinDetails?.description?.en
        ? new DOMParser()
            .parseFromString(coinDetails.description.en, "text/html")
            .body.textContent ?? ""
        : "";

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