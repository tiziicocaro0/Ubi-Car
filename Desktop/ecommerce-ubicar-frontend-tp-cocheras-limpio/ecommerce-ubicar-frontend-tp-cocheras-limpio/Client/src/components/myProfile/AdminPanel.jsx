import React from 'react'
import { Link } from 'react-router-dom';
import BackButton from '../BackButton';

const AdminPanel = () => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900">
        Panel administrador
      </h2>

      <p className="mt-2 text-gray-500">
        Como administrador podés supervisar usuarios registrados, revisar
        publicaciones activas y controlar el uso general de la plataforma.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-900">
            Usuarios
          </p>

          <p className="mt-1 text-sm text-gray-500">
            Consultá cuentas registradas, roles y estados de usuario.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-900">
            Cocheras
          </p>

          <p className="mt-1 text-sm text-gray-500">
            Supervisá publicaciones y verificá que la información sea correcta.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 md:col-span-2">
          <p className="font-bold text-gray-900">
            Reportes
          </p>

          <p className="mt-1 text-sm text-gray-500">
            Revisá información general sobre reservas, actividad y uso de la plataforma.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AdminPanel;
