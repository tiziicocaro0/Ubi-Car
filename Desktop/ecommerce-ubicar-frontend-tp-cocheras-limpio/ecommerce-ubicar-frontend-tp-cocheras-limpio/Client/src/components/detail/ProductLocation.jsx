import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";



const ProductLocation = ({ product }) => {
  const latitude = product.latitude || -34.6037;
  const longitude = product.longitude || -58.3816;

  const position = [latitude, longitude];

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-blue-950">
        Ubicación y accesibilidad
      </h2>

      <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
        <MapContainer
          center={position}
          zoom={14}
          scrollWheelZoom={false}
          className="h-[360px] w-full"
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker position={position}>
            <Popup>
              <strong>{product.title}</strong>
              <br />
              {product.address || product.zone || "Ubicación aproximada"}
            </Popup>
          </Marker>
        </MapContainer>
      </div>

      <div className="mt-4 rounded-xl bg-white p-4 shadow-sm">
        <p className="font-semibold text-blue-950">Cómo llegar</p>

        <p className="mt-1 text-sm text-gray-600">
          {product.address
            ? `Ubicación aproximada: ${product.address}, ${product.zone}`
            : `Zona aproximada: ${product.zone || "CABA"}`}
        </p>
      </div>
    </section>
  );
};

export default ProductLocation;