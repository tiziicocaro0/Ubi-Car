import React from 'react'
import { useSearchParams } from "react-router-dom";  //Hook de React Router que permite leer y modificar los parámetros de búsqueda de la URL.

const SortFilter = () => {

    const [searchParams, setSearchParams] = useSearchParams();  //Hook de React Router permite leer y modificar los parámetros de búsqueda de la URL.

        const sort = searchParams.get("sort") || "";  //Lee el valor del parámetro "sort" de la URL. Si no existe, devuelve una cadena vacía.

        const handleChange = (e) => {  //Función que se llama cada vez que el usuario cambia el valor del select de ordenamiento. Recibe el nuevo valor.
            const newSearchParams = new URLSearchParams(searchParams);  //Crea una nueva instancia de URLSearchParams a partir de los parámetros actuales. Esto es necesario porque searchParams es inmutable.

            if (e.target.value) {  
                newSearchParams.set("sort", e.target.value); //Le llega price_asc o price_desc y actualiza el parámetro "sort" de newSearchParams con ese valor.
            } else {  
                newSearchParams.delete("sort");
            }
            
            setSearchParams(newSearchParams);  //Actualiza los parámetros de búsqueda en la URL con los nuevos valores.
        }
  return (
     <select
      value={sort}
      onChange={handleChange}
      className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm outline-none transition hover:border-blue-700"
    >
      <option value="">Ordenar</option>
      <option value="price_asc">Menor precio</option>
      <option value="price_desc">Mayor precio</option>
    </select>
  )
}

export default SortFilter;
