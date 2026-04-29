export const getColor = (element) => {
    return element > 28
        ? "text-danger"
        : element < 10
            ? "text-info"
            : element >= 20 && element <= 27 // Cambia el rango aquí
                ? "text-warning"
                : element >= 11 && element < 20 // Asegúrate de que no haya conflicto
                    ? "text-primary"
                    : "text-secondary";
};
