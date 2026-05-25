import React from 'react'
import { Link } from 'react-router-dom';
import BackButton from '../BackButton';

const UserPanel = () => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900">
        Panel de usuario
      </h2>

      <p className="mt-2 text-gray-500">
        Desde tu cuenta podés consultar tus reservas, revisar tu carrito y
        seguir el estado de tus próximas cocheras.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-900">
            Reservas
          </p>

          <p className="mt-1 text-sm text-gray-500">
            Consultá las cocheras que reservaste y sus fechas.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-900">
            Carrito
          </p>

          <p className="mt-1 text-sm text-gray-500">
            Revisá las cocheras agregadas antes de confirmar.
          </p>
        </div>
      </div>
    </div>
  )
}

export default UserPanel;
