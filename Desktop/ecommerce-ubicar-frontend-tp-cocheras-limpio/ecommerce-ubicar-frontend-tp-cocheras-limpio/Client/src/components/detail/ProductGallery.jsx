import React from 'react'
import { use } from 'react';
import { useState } from 'react';
import { useEffect } from 'react';

//Sería la parte visual de las imágenes

 const ProductGallery = ({imageIds}) => {

    const [images, setImages] = useState([]); // Aquí se guardarían las URLs de las imágenes del producto.
    const [selectedImage, setSelectedImage] = useState(null);  //selectedImage -> guarda la imagen que el usuario tocó
   
    useEffect(() => {
        if (!imageIds || imageIds.length === 0) {
        setImages([]);
        return;
        }

        const imagePromises = imageIds.map((imageId) =>
      fetch(`http://localhost:4002/images/mostrar?id=${imageId}`)
        .then((response) => {
          if (!response.ok) {
            throw new Error("No se pudo cargar una imagen");
          }

          return response.json();
        })

        .then((data) => {
          return {
            id: imageId,
            url: `data:image/jpeg;base64,${data.file}`,
          };
        })
    );


     Promise.all(imagePromises)
        .then((imagesData) => {
            setImages(imagesData);
        })
        .catch((error) => {
            //console.error("Error al cargar imágenes:", error);
            setImages([]);
        });
    }, [imageIds]);


    if (images.length === 0) {
    return (
      <div className="flex h-[420px] items-center justify-center rounded-2xl bg-gray-100 text-gray-500">
        Sin imágenes disponibles
      </div>
    );
  }

  const mainImage = images[0];
  const sideImages = images.slice(1, 3);


  return (

        <>
            <section className="grid w-full grid-cols-1 gap-2 overflow-hidden rounded-3xl md:grid-cols-3">
            <button
                onClick={() => setSelectedImage(mainImage.url)}
                className="aspect-[16/9] overflow-hidden bg-gray-100 md:col-span-2"
            >
                <img
                src={mainImage.url}
                alt="Imagen principal del producto"
                className="block h-full w-full object-cover transition hover:brightness-90"
                />
            </button>

            <div className="hidden gap-2 md:grid">
                {images.slice(1, 3).map((image) => (
                <button
                    key={image.id}
                    onClick={() => setSelectedImage(image.url)}
                    className="aspect-[16/9] overflow-hidden bg-gray-100"
                >
                    <img
                    src={image.url}
                    alt="Imagen del producto"
                    className="block h-full w-full object-cover transition hover:brightness-90"
                    />
                </button>
                ))}
            </div>
            </section>

            {selectedImage && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6">
                <button
                onClick={() => setSelectedImage(null)}
                className="absolute right-6 top-6 rounded-full bg-white px-4 py-2 font-semibold text-gray-900"
                >
                X
                </button>

                <img
                src={selectedImage}
                alt="Imagen ampliada"
                className="max-h-[90vh] max-w-[90vw] rounded-xl object-contain"
                />
            </div>
            )}
        </>

  )
}

export default ProductGallery;
