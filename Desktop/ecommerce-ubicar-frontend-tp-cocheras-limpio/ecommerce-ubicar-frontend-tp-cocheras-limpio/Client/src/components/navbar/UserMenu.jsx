import React from 'react'
import { Link } from "react-router-dom";
import { useState } from "react";

const MENU_LINKS = {
  USER: [
    { label: "Mi perfil", path: "/mi-perfil" },
    { label: "Mis reservas", path: "/mis-reservas" },
  ],

  SELLER: [
    { label: "Mi perfil", path: "/mi-perfil" },
    { label: "Mis cocheras", path: "/seller/cocheras" },
    { label: "Publicar cochera", path: "/seller/nueva-cochera" },
  ],

  ADMIN: [
    { label: "Mi perfil", path: "/mi-perfil" },
    { label: "Panel admin", path: "/admin" },
    { label: "Usuarios", path: "/admin/usuarios" },
    { label: "Publicaciones", path: "/admin/publicaciones" },
  ],
};


const UserMenu = ({user, onLogout}) => {

    const [isOpen, setIsOpen] = useState(false);

    const menuLinks = MENU_LINKS[user?.role] || MENU_LINKS.USER;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-full border border-gray-300 bg-white p-1 pr-3 shadow-sm transition hover:shadow-md"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-900">
          {user?.firstname?.charAt(0)?.toUpperCase() || "U"}
        </div>

        <span className="hidden text-sm font-medium text-gray-700 md:block">
          {user?.firstname || "Usuario"}
        </span>

        <span className="text-xs text-gray-500">▼</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-14 z-50 w-64 rounded-2xl border border-gray-200 bg-white p-3 shadow-xl">
          <div className="border-b border-gray-100 px-3 py-3">
            <p className="font-semibold text-gray-900">
              {user?.firstname || "Usuario"}
            </p>

            <p className="text-sm text-gray-500">
              {user?.role}
            </p>
          </div>

          <div className="mt-2 space-y-1">
            {menuLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-blue-50 hover:text-blue-700"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-2 border-t border-gray-100 pt-2">
            <button
              type="button"
              onClick={onLogout}
              className="w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserMenu;
