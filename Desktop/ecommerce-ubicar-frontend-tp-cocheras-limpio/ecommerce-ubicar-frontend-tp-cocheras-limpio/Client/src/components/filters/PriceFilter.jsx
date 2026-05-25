import React from 'react'
import { useSearchParams } from "react-router-dom";  //Hook de React Router que permite leer y modificar los parámetros de búsqueda de la URL.

const PriceFilter = () => {

    const [searchParams, setSearchParams] = useSearchParams();  //Hook de React Router permite leer y modificar los parámetros de búsqueda de la URL.

    const minPrice = searchParams.get("minPrice") || "";  //Lee el valor del parámetro "minPrice" de la URL. Si no existe, devuelve una cadena vacía.
    const maxPrice = searchParams.get("maxPrice") || "";  //Lee el valor del parámetro "maxPrice" de la URL. Si no existe, devuelve una cadena vacía.

    const handlePrice = (name, value) => {  //Función que se llama cada vez que el usuario cambia el valor de alguno de los inputs de precio. Recibe el nombre del parámetro ("minPrice" o "maxPrice") y el nuevo valor.
        const newSearchParams = new URLSearchParams(searchParams);  //Crea una nueva instancia de URLSearchParams a partir de los parámetros actuales. Esto es necesario porque searchParams es inmutable.

        if (value) {  //Si el nuevo valor no está vacío, actualiza el parámetro correspondiente en newSearchParams.
            newSearchParams.set(name, value);
        } else {  //Si el nuevo valor está vacío, elimina el parámetro correspondiente de newSearchParams.
            newSearchParams.delete(name);
        }
        
        setSearchParams(newSearchParams);  //Actualiza los parámetros de búsqueda en la URL con los nuevos valores.
    }

  return (
    <div className="flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 shadow-sm">
      <input
        type="number"
        placeholder="Mín."
        value={minPrice}
        onChange={(e) => handlePrice("minPrice", e.target.value)}
        className="w-20 bg-transparent text-sm outline-none"
      />

      <span className="text-gray-300">|</span>

      <input
        type="number"
        placeholder="Máx."
        value={maxPrice}
        onChange={(e) => handlePrice("maxPrice", e.target.value)}
        className="w-20 bg-transparent text-sm outline-none"
      />
    </div>
  )
}

export default PriceFilter;
