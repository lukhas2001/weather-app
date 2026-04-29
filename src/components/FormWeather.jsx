import { Button, Input } from "@mui/material";
import { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";

const FormWeather = () => {
  const { register, handleSubmit, errors, reset, setCity } =
    useContext(WeatherContext);

  const onSubmit = (data) => {
    setCity(data.weather.trim());
    reset();
  };

  return (
    <div className="container col-4">
      <form
        className="d-flex justify-content-center flex-column m-4"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Input
          placeholder="Ingrese una ciudad"
          className="mb-4"
          type="text"
          {...register("weather", {
            required: "Debe ingresar una ciudad",
            minLength: {
              value: 2,
              message: "Debe tener al menos 4 caracteres",
            },
            maxLength: {
              value: 20,
              message: "No puede tener mas de 20 caracteres",
            },
          })}
        />

        {errors.weather && (
          <div className="alert alert-danger text-center">
            <h6 className="text-danger mb-4">{errors.weather.message}</h6>
          </div>
        )}

        <Button
          color="secondary"
          className="mb-4 col-6 m-auto"
          type="submit"
          variant="outlined"
        >
          Enviar
        </Button>
      </form>
    </div>
  );
};

export default FormWeather;
