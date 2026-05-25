import React from 'react'
import { useSearchParams } from "react-router-dom";

const ClearFilterButton = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    const handleClear = () => {
        const newParams = new URLSearchParams(searchParams);  //Crea una nueva instancia de URLSearchParams a partir de los parámetros actuales. Esto es necesario porque searchParams es inmutable.
       
       newParams.delete("minPrice");  //Elimina el parámetro "minPrice" de newParams.
        newParams.delete("maxPrice");
        newParams.delete("sort");

        setSearchParams(newParams);  //Actualiza los parámetros de búsqueda en la URL con los nuevos valores, que en este caso es sin los parámetros de precio y ordenamiento.
    }
  return (
    <button
      type="button"
      onClick={handleClear}
      className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-600 shadow-sm transition hover:bg-gray-100"
    >
      Limpiar filtros
    </button>
  )
}

export default ClearFilterButton;
