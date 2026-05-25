import { useState } from "react";
import { IoSearch } from "react-icons/io5";
import { useNavigate, useSearchParams } from "react-router-dom";


const SearchBar = ({ variant = "hero" }) => {    //Recibe una funcion del componente padre llamada onSearch, tambien recibe variant, que puede ser "hero" o "compact" 

  const navigate = useNavigate();
  const [urlSearchParams] = useSearchParams();

  const [location, setLocation] = useState(urlSearchParams.get("location") || "");  // location -> guarda la ubicación escrita
  const [date, setDate] = useState(urlSearchParams.get("date") || "");   // date -> guarda la fecha seleccionada
  const [vehicleType, setVehicleType] = useState(urlSearchParams.get("vehicleType") || "");   // vehicleType -> guarda el tipo de vehículo seleccionado (auto, moto, camioneta)

  const isCompact = variant === "compact";

  const handleSubmit = (e) => {
    e.preventDefault();

   const params = new URLSearchParams();

    if (location.trim()) {
      params.set("location", location.trim());
    }

    if (date) {
      params.set("date", date);
    }

    if (vehicleType) {
      params.set("vehicleType", vehicleType);
    }

    navigate(`/home?${params.toString()}`);
  };

    
  return (
    <form
      onSubmit={handleSubmit}
      className={
        isCompact
          ? "hidden w-full max-w-xl items-center rounded-full border border-gray-200 bg-white px-3 py-2 shadow-sm md:flex"
          : "mx-auto flex w-full max-w-4xl items-center rounded-full bg-white p-2 shadow-xl"
      }
    >
      <div className="flex-1 border-r px-6">
        <label className={
            isCompact
              ? "block text-[10px] font-bold uppercase text-gray-500"
              : "block text-xs font-bold uppercase text-gray-500"
          }>
          Ubicación
        </label>
        <input
          type="text"
          placeholder={isCompact ? "Lugar" : "¿Dónde querés estacionar?"}
          value={location}
          onChange={(e) => setLocation(e.target.value)}   //Cada vez que escribís algo, React actualiza el estado.
          className="w-full border-none bg-transparent text-sm outline-none"
        />
      </div>

      <div className={isCompact ? "flex-1 border-r px-3" : "flex-1 border-r px-6"}>
        <label className={
            isCompact
              ? "block text-[10px] font-bold uppercase text-gray-500"
              : "block text-xs font-bold uppercase text-gray-500"
          }>
          Fecha
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border-none bg-transparent text-sm outline-none"
        />
      </div>

      <div className={isCompact ? "flex-1 px-3" : "flex-1 px-6"}>
        <label className={
            isCompact
              ? "block text-[10px] font-bold uppercase text-gray-500"
              : "block text-xs font-bold uppercase text-gray-500"
          }>
          Vehículo
        </label>
        <select
          value={vehicleType}
          onChange={(e) => setVehicleType(e.target.value)}
          className="w-full border-none bg-transparent text-sm outline-none"
        >
          <option value="">Todos</option>
          <option value="AUTO">Auto</option>
          <option value="MOTO">Moto</option>
          <option value="CAMIONETA">Camioneta</option>
        </select>
      </div>

      <button
        type="submit"
        className={
          isCompact
            ? "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-700 text-white transition hover:bg-blue-800"
            : "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-700 text-white transition hover:bg-blue-800"
        }
      >
        <IoSearch />
      </button>
    </form>
  );
};

export default SearchBar;