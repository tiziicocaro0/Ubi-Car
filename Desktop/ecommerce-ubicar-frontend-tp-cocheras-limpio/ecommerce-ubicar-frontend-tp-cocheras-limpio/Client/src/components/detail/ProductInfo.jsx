import React from 'react'

//Sería la información principal del producto.

 const ProductInfo = ({product}) => {
  return (
     <section className="mt-8">
      <div className="flex items-center gap-3">
        <span className="rounded bg-green-100 px-2 py-1 text-xs font-bold uppercase text-green-700">
          {product.active ? "Disponible ahora" : "No disponible"}
        </span>

      </div>

      <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-blue-950">
        {product.title}
      </h1>

      {product.address && (
        <p className="mt-3 text-sm font-medium text-gray-500">
          📍 {product.address}
        </p>
      )}

      <div className="mt-8 border-t border-gray-200 pt-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-900">
            {product.sellerName ? product.sellerName.charAt(0).toUpperCase() : "V"}
          </div>

          <div>
            <p className="font-semibold text-blue-950">
              Publicado por {product.sellerName || "vendedor"}
            </p>
            <p className="text-sm text-gray-500">
              Vendedor verificado
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-bold text-gray-900">
          Sobre esta cochera
        </h2>

        <p className="mt-4 max-w-3xl leading-7 text-gray-600">
          {product.description}
        </p>
      </div>

    </section>
  )
}

export default ProductInfo;
