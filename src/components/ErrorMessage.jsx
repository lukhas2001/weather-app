import { useContext } from "react";
import { WeatherContext } from "../context/WeatherContext";

const ErrorMessage = () => {
  const { error } = useContext(WeatherContext);

  return (
    <div className="col-7 m-auto alert alert-danger text-center animate__animated animate__shakeX">
      <h6 className="text-danger">
        <b>La ciudad ingresada no es valida o no existe en nuestro sistema</b>
      </h6>
      <h6 className="text-danger">Codigo de error: {error.code}</h6>
      <h6 className="text-danger">Mensaje del error: {error.message}</h6>
    </div>
  );
};

export default ErrorMessage;
