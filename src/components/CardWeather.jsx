import { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";
import { getColor } from "../helpers/getColor";

const CardWeather = () => {
  const { name, data, weather, timezone, country } = useContext(WeatherContext);
  const [weatherProps] = weather;

  return (
    <>
      <div className="container col-7 animate__animated animate__backInDown border border-primary rounded p-4 bg-info bg-opacity-10">
        <h4 className="text-dark-emphasis text-center border rounded-pill border-primary p-2">
          {name}, {country}
        </h4>
        <p className="text-secondary text-center">
          <small>
            <b>{timezone}</b>
          </small>
        </p>
        <div className="d-flex justify-content-center">
          <div className="container text-center">
            <h2
              className={`border mt-4 col-7 m-auto rounded-pill pb-1 pt-1 px-2 bg-body-secondary ${getColor(
                data.temp
              )}`}
            >
              <b>{data.temp}℃</b>
            </h2>
          </div>
          <div className="container text-center">
            <p className="text-dark-emphasis">
              Cielo: <b>{weatherProps.description}</b>
            </p>
            <img
              className="bg-light-subtle rounded-pill w-25"
              src={`
                https://openweathermap.org/img/wn/${weatherProps.icon}.png`}
              alt={weatherProps.description}
            />
          </div>
        </div>
        <h6 className="text-dark-emphasis">
          Sensacion Termica:{" "}
          <b
            className={`border mt-4 col-7 m-auto rounded-pill pb-1 pt-1 px-2 bg-body-secondary ${getColor(
              data.feels_like
            )}`}
          >
            {data.feels_like}℃
          </b>
        </h6>
        <h6 className="text-dark-emphasis mt-3">
          <b
            className={`border mt-4 col-7 m-auto rounded-pill pb-1 pt-1 px-2 bg-body-secondary ${getColor(
              data.temp_min
            )}`}
          >
            {data.temp_min}℃
          </b>{" "}
          /{" "}
          <b
            className={`border mt-4 col-7 m-auto rounded-pill pb-1 pt-1 px-2 bg-body-secondary ${getColor(
              data.temp_max
            )}`}
          >
            {data.temp_max}℃
          </b>
        </h6>
        <h6 className="text-dark-emphasis mt-3">
          Humedad:{" "}
          <b
            className={`border mt-4 col-7 m-auto rounded-pill pb-1 pt-1 px-2 bg-body-secondary ${
              data.humidity >= 75
                ? "text-danger"
                : data.humidity >= 50
                ? "text-warning"
                : data.humidity >= 25
                ? "text-primary"
                : "text-info"
            }`}
          >
            {data.humidity}%
          </b>
        </h6>
      </div>
    </>
  );
};

export default CardWeather;
