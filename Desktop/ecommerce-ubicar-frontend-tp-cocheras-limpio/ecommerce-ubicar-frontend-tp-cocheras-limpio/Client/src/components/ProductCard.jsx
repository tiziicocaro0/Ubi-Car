import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ProductCard({ product , onAddToCart}) {
    const [imageUrl, setImageUrl] = useState("https://via.placeholder.com/300");
    const [isFavorite, setIsFavorite] = useState(false);
    const navigate = useNavigate();

     useEffect(() => {
        const firstImageId = product.imageIds?.[0];

        if (!firstImageId) return;

        fetch(`http://localhost:4002/images/mostrar?id=${firstImageId}`)
        .then((response) => {
            if (!response.ok) {
            throw new Error("No se pudo cargar la imagen");
            }

            return response.json();
        })
        .then((data) => {
            setImageUrl(`data:image/jpeg;base64,${data.file}`);
        })
        .catch((error) => {
            console.error("Error al cargar imagen:", error);
        });
  }, [product.imageIds]);


    const handleAddToCart = (e) => {
        e.stopPropagation();
        onAddToCart(product);
    }

    const handleViewDetail = () => {
        navigate(`/product/${product.id}`);
    };

  const handleFavorite = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  return (
    <article onClick={handleViewDetail} className="group cursor-pointer">

        
        <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-2xl shadow-md">

             <img src={imageUrl} alt={product.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"/>

             {product.active && (
                <div className="absolute left-3 top-3 rounded-md bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-gray-700 shadow-sm">
                    Disponible
                </div>
                )}
             <button
                onClick={handleFavorite}
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl shadow-md transition hover:scale-105"
                >
                <span className={isFavorite ? "text-red-500" : "text-gray-700"}>
                    ♥
                </span>
            </button>

         </div>


            <div className="mt-4 flex flex-col gap-3 text-left">

                <div>
                    
                    <h3 className="text-base font-semibold text-gray-900">
                        {product.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                        {product.description}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                        Tipo de vehículo: {product.vehicleType}
                    </p>

                    <p className="mt-2 text-sm text-gray-900">
                        <span className="font-semibold">${product.price}</span> / día
                    </p>
                </div>


               <button
                    onClick={(e) => handleAddToCart(e, product.id)}
                    >
                    + Agregar a carrito
                    </button>
            </div>

    </article>
  );
}

export default ProductCard;
