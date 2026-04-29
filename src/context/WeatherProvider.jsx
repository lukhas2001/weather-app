import { useState } from "react";
import { WeatherContext } from "./WeatherContext";
import { useForm } from "react-hook-form";
import useFetch from "../hooks/useFetch";

const WeatherProvider = ({ children }) => {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [city, setCity] = useState("Buenos Aires");

  const { data, name, weather, isLoading, error, hasError, timezone, country } =
    useFetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`
    );

  return (
    <WeatherContext.Provider
      value={{
        register,
        handleSubmit,
        errors,
        reset,
        setCity,
        data,
        name,
        weather,
        isLoading,
        error,
        hasError,
        timezone,
        country,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};

export default WeatherProvider;
