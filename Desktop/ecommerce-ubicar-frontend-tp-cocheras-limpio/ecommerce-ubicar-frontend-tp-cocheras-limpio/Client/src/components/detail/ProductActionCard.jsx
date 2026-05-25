import React from 'react'


//Sería la card de la derecha, como en Airbnb, donde aparece el precio y el botón.


 const ProductActionCard = ({product}) => {

  const handleAddToCart = () => {  //arreglar
    console.log("Producto agregado al carrito:", product);
  };


  const handleReserveNow = () => {  //arreglar
    console.log("Reservar ahora:", product);
  };

  return (
      <aside className="sticky top-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-xl">
        <div className="flex items-end justify-between">
          <p className="text-2xl font-bold text-blue-950">
            ${product.price}
            <span className="text-sm font-normal text-gray-500"> / día</span>
          </p>

        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-gray-300">
          <div className="grid grid-cols-2">
            <div className="border-r border-gray-300 p-3">
              <label className="block text-xs font-bold uppercase text-gray-600">
                Desde
              </label>
              <input
                type="date"
                className="mt-1 w-full bg-transparent text-sm outline-none"
              />
            </div>

            <div className="p-3">
              <label className="block text-xs font-bold uppercase text-gray-600">
                Hasta
              </label>
              <input
                type="date"
                className="mt-1 w-full bg-transparent text-sm outline-none"
              />
            </div>
          </div>

          <div className="border-t border-gray-300 p-3">
            <label className="block text-xs font-bold uppercase text-gray-600">
              Vehículo
            </label>
            <p className="mt-1 text-sm text-gray-700">
              {product.vehicleType}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-3 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>Precio por día</span>
            <span>${product.price}</span>
          </div>

          <div className="border-t border-gray-200 pt-3">
            <div className="flex justify-between text-lg font-bold text-blue-950">
              <span>Total</span>
              <span>${product.price}</span>
            </div>
          </div>
        </div>

        <button
            onClick={handleAddToCart}
             className="mt-6 w-full rounded-xl bg-gradient-to-r from-blue-400 via-blue-500 to-blue-400 px-4 py-3 font-bold text-white shadow-lg transition duration-300 hover:scale-105 hover:from-blue-500 hover:via-blue-600 hover:to-blue-500 active:scale-95"
            >
            Agregar al carrito
        </button>

        <button
          type="button"
          onClick={handleReserveNow}
           className="mt-6 w-full rounded-xl bg-gradient-to-r from-blue-900 via-blue-900 to-blue-800 px-4 py-3 font-bold text-white shadow-lg transition duration-300 hover:scale-105 hover:from-blue-700 hover:via-blue-800 hover:to-blue-700 active:scale-95"
            >
          Reservar ahora
        </button>
    </aside>
  )
}

export default ProductActionCard;
