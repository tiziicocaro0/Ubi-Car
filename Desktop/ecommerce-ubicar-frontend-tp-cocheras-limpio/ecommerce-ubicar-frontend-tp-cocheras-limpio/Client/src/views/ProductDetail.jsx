import React from 'react'
import { use } from 'react';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProductGallery from '../components/detail/ProductGallery';
import ProductInfo from '../components/detail/ProductInfo';
import ProductActionCard from '../components/detail/ProductActionCard';
import ProductLocation from "../components/detail/ProductLocation";
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';


// - leer el id desde la URL
// - hacer fetch al backend con getProductById
// - guardar el producto en useState
// - manejar loading/error
// - decidir si el usuario es comprador o vendedor
// - renderizar los componentes del detalle


 const ProductDetail = () => {

    const { id } = useParams();   //lee el id que viene en la URL.

     const [product, setProduct] = useState(null);
     const [error, setError] = useState("");

     useEffect(() => {
        fetch(`http://localhost:4002/products/obtener/${id}`)
            .then((response) => {
              if (!response.ok) {
                throw new Error("No se pudo cargar el producto");
            }

                return response.json();
            })
            .then((data) => {
                setProduct(data);
                setError("");
            })
            .catch((error) => {
                console.error("Error:", error);
                setError(error.message);
            });
        }, [id]);  


        if (error) {
            return (
            <main className="mx-auto max-w-7xl px-6 py-10">
                <p className="rounded-lg bg-red-100 p-3 text-red-700">
                {error}
                </p>
            </main>
            );
        }

        if (!product) {
            return (
            <main className="mx-auto max-w-7xl px-6 py-10">
                <p>Cargando producto...</p>
            </main>
         );
  }

  return (
    <>
    
        <main className="mx-auto max-w-7xl px-6 py-8">
            
            <BackButton />

            <ProductGallery imageIds={product.imageIds} />

            <section className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <ProductInfo product={product} />
                </div>

                <div className="lg:col-span-1">
                    <ProductActionCard product={product} />
                </div>
            </section>

            <ProductLocation product={product} />

        </main>

        <Footer />

  </>
  )
}

export default ProductDetail
