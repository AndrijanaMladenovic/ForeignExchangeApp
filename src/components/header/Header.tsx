import MarketTicker from "./MarketTicker";
import MarketTickerItem from "./MarketTickerItem";
import logo from "../../assets/images/logo.svg";
import { useExchangeRates } from "../../hooks/useExchangeRates";
function Header() {
  const { data, isPending, isError, error } = useExchangeRates("USD");
  if (isPending) {
    return <p>Loading currencies</p>;
  }
  if (isError) {
    return <p>{error.message}</p>;
  }
  return (
    <div>
      <div className=" flex justify-between">
        <img src={logo} alt="logo" />
        <div>
          <p>{data.length} CURRENCIES · EOD · ECB DATA </p>
        </div>
      </div>
      <MarketTicker />
      <MarketTickerItem />
    </div>
  );
}

export default Header;
