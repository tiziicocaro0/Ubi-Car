import React from 'react'
import { Link } from 'react-router-dom';

const SellerPanel = () => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900">
        Panel vendedor
      </h2>

      <p className="mt-2 text-gray-500">
        Como vendedor podés gestionar tus cocheras publicadas, revisar reservas
        recibidas y mantener actualizada la información de tus espacios.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <p className="text-sm font-bold text-gray-900">
            Cocheras
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Administrá tus espacios disponibles.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <p className="text-sm font-bold text-gray-900">
            Reservas
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Consultá las solicitudes recibidas.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <p className="text-sm font-bold text-gray-900">
            Publicaciones
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Mantené tus datos actualizados.
          </p>
        </div>
      </div>
    </div>
  )
}

export default SellerPanel;
