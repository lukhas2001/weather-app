import Footer from "../ui/Footer";
import Header from "../ui/Header";
import FormWeather from "./FormWeather";
import DataWeather from "./DataWeather";

const WeatherApp = () => {
  return (
    <>
      <Header title="App clima" />
      <FormWeather />
      <DataWeather />
      <Footer />
    </>
  );
};

export default WeatherApp;
