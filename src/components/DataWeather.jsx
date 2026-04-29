import { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";
import Spinner from "../ui/Spinner";
import ErrorMessage from "./ErrorMessage";
import CardWeather from "./CardWeather";

const DataWeather = () => {
  const { isLoading, hasError } = useContext(WeatherContext);

  return (
    <>
      {hasError ? <ErrorMessage /> : isLoading ? <Spinner /> : <CardWeather />}
    </>
  );
};

export default DataWeather;
