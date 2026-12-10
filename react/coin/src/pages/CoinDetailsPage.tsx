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

    if (loading) return <Loading />
    if (error) return <ErrorMessage message={error} onRetry={refetch} />
    if (!coinDetails) return null

    const description = coinDetails.description.en.replace(/<[^>]*>/g, "")

    return (
        <section className="coin-details-page space-y-6">
            <CoinHeader coinDetails={coinDetails} />
            <CoinPrice coinDetails={coinDetails} />
            <CoinChart />
            <CoinStats coinDetails={coinDetails} />
            {description && (
                <CoinDescription description={description} />
            )}
            <BackToCoinsLink>&larr; Back to Coins List</BackToCoinsLink>
        </section>
    );
}

export default CoinDetailsPage;