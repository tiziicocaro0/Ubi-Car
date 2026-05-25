import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";


// - traer productos del backend
// - guardar productos en un estado
// - mostrar errores si falla el fetch
// - recorrer los productos con map
// - renderizar una ProductCard por cada producto


const ProductList = ({ searchParams }) => {  //Recibe un dato desde el padre, el Home.

    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");
    const [cart, setCart] = useState([]);

    useEffect(() => {

        let url = "http://localhost:4002/products/obtener/productosActivos";  //URL por defecto.

       if (searchParams?.date) {
            url = `http://localhost:4002/products/obtener/productosDisponibles?date=${searchParams.date}`;
        } else if (searchParams?.vehicleType) {
            url = `http://localhost:4002/products/obtener/productosTipo/${searchParams.vehicleType}`;
        } 
        else if (searchParams.minPrice || searchParams.maxPrice) {
            const min = searchParams.minPrice || 0;
            const max = searchParams.maxPrice || 999999; //Un número muy alto para asegurar que incluya todos los productos por encima del mínimo.
            
            url = `http://localhost:4002/products/obtener/productosPrecio?min=${min}&max=${max}`;
        }

        fetch(url)
            .then(async (response) => {
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message);
            }

            return response.json();
            })
            .then((data) => {  //Es lo que vino del backend.

                
                let filteredProducts = data;

                if (searchParams?.vehicleType) {
                filteredProducts = filteredProducts.filter(
                    (product) => product.vehicleType === searchParams.vehicleType
                );
                }

                 if (searchParams?.location) {

                    const locationSearch = searchParams.location.toLowerCase();

                    filteredProducts = filteredProducts.filter((product) =>
                        product.address?.toLowerCase().includes(locationSearch) ||
                        product.title?.toLowerCase().includes(locationSearch) ||
                        product.description?.toLowerCase().includes(locationSearch)
                    );
                }

                if (searchParams.minPrice) {
                    filteredProducts = filteredProducts.filter(
                        (product) => product.price >= parseFloat(searchParams.minPrice)
                    );
                }

                if (searchParams.maxPrice) {
                    filteredProducts = filteredProducts.filter(
                        (product) => product.price <= parseFloat(searchParams.maxPrice)
                    );
                }

                if (searchParams.sort === "price_asc") {
                    filteredProducts = [...filteredProducts].sort(
                        (a, b) => a.price - b.price
                    );
                } 

                 if (searchParams.sort === "price_desc") {
                  filteredProducts = [...filteredProducts].sort(
                    (a, b) => b.price - a.price
                  );
                }

                setProducts(filteredProducts);
                setError("");
            })
            .catch((error) => {
            console.error("Error:", error);
            setError(error.message);
            });
    }, [searchParams]);  //Cada vez que searchParams cambie, se vuelve a ejecutar el useEffect y se hace un nuevo fetch con la nueva búsqueda.

    const handleAddToCart = (product) => {
        const alreadyExists = cart.some((item) => item.id === product.id);

        if (alreadyExists) {
        alert("Este producto ya está en el carrito"); //Esta mal.
        return;
        }

        setCart([...cart, product]);
        alert("Producto agregado al carrito");
    };


  return (
    <section className="mx-auto max-w-7xl px-6 py-8 text-left">

         {error && (
        <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
          {error}
        </p>
      )}

       <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.length > 0
        ? products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />))
        : !error && <p>No se encontraron productos disponibles.</p>   
    }
        
      </div>
    </section>
  )
}

export default ProductList;