import moment from "moment-timezone";

const getLocalTime = (timezone) => {
    // Verifica si se ha proporcionado una zona horaria válida
    if (!timezone) return { localTime: null };
    // Obtener la hora actual en UTC
    const currentTimeUTC = moment.utc();
    // Ajustar la hora local según el desplazamiento (en milisegundos)
    const localTime = currentTimeUTC.add(timezone, 'seconds').format('YYYY-MM-DD HH:mm'); // Puedes elegir el formato que necesites

    return { localTime };
}

export default getLocalTime;
