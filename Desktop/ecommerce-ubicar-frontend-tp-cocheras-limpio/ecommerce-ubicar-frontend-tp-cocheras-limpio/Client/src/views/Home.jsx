import Footer from "../components/Footer";
import Hero from "../components/Hero";
import ProductList from "../components/ProductList";
import { useSearchParams } from "react-router-dom";
import FilterBar from "../components/filters/FilterBar";


//- si el usuario ya buscó o no
// - qué parámetros buscó
// - si se muestra el Hero o no
// - pasarle la búsqueda a ProductList



const Home = () => {

    const [urlSearchParams] = useSearchParams();

    const location = urlSearchParams.get("location") || "";
    const date = urlSearchParams.get("date") || "";
    const vehicleType = urlSearchParams.get("vehicleType") || "";
    const sort = urlSearchParams.get("sort") || "";
    const minPrice = urlSearchParams.get("minPrice") || "";
    const maxPrice = urlSearchParams.get("maxPrice") || "";
    

    const hasSearched = location || date || vehicleType || sort || minPrice || maxPrice;  //Si alguno de los parámetros tiene un valor, entonces se considera que ya se buscó algo.

    const searchParams = {
        location,
        date,
        vehicleType,
        sort,
        minPrice,
        maxPrice
    };


  return (
    <main className="w-full">
         {!hasSearched && <Hero />}  {/* Si no se buscó nada, muestra el Hero. Le pasa la función handleSearch para que el Hero se la mande a la SearchBar. Cuando la SearchBar mande los datos, handleSearch los guarda y marca que ya se buscó. Entonces el Hero desaparece y aparece el listado de productos. */}    

      <section className="mx-auto max-w-7xl px-6 py-10">
        {hasSearched && (
          <div className="mb-8">
            <FilterBar />
          </div>
        )}
        
        <p className="text-sm text-gray-500">
          {hasSearched ? "Resultados de búsqueda" : "Explorá nuestras cocheras"}
        </p>

        <h2 className="mt-2 text-3xl font-bold text-gray-900">
          {hasSearched ? "Cocheras encontradas" : "Cocheras destacadas"}
        </h2>
      </section>

      <ProductList searchParams={searchParams} /> {/*//Le pasa los parámetros de búsqueda al ProductList para que filtre los productos. Si no se buscó nada, searchParams es null, entonces ProductList muestra todos los productos. Si se buscó algo, searchParams tiene los datos de búsqueda, entonces ProductList filtra los productos según esos datos. */} 
    
        <Footer />
    </main>
  );
};

export default Home;