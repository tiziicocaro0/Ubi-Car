import React from 'react'
import { Link } from "react-router-dom";


const AuthButtons = () => {
  return (
    <div className="flex items-center gap-3">
      <Link
        to="/login"
        className="rounded-full bg-gray-100 px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-200 hover:text-gray-900 active:scale-95"
      >
        Iniciar sesión
      </Link>

      <Link
        to="/registro"
        className="rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold !text-white shadow-md transition hover:bg-blue-800 active:scale-95"
      >
        Registrarse
      </Link>
    </div>
  )
}

export default AuthButtons;
