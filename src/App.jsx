import Login from "./components/Login";
import WeatherApp from "./components/WeatherApp";
import WeatherProvider from "./context/WeatherProvider";

const App = () => {
  return (
    <>
      <WeatherProvider>
        {/* <Login /> */}
        <WeatherApp />
      </WeatherProvider>
    </>
  );
};

export default App;
