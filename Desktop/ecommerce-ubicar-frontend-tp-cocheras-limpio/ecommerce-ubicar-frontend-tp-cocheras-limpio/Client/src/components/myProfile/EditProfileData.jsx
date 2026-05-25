import React from 'react'
import { useState, useEffect } from 'react';



const UPDATE_PROFILE_API = "http://localhost:4002/users/user/actualizar";

const EditProfileData = ({ profileData, onClose, onSave }) => {

   const [formData, setFormData] = useState({
    firstname: profileData.firstname || "",
    lastname: profileData.lastname || "",
    email: profileData.email || "",
    role: profileData.role || "USER",
    password: "********",
  }); 

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
 



   const inputClass =
    "w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-700 focus:ring-4 focus:ring-blue-100";

  

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (formData.email && !emailRegex.test(formData.email)) {
      setError("Ingresá un email válido.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setError("No se encontró una sesión activa.");
      return;
    }

    const dataToSend = {
      firstname: formData.firstname || profileData.firstname,
      lastname: formData.lastname || profileData.lastname,
      email: formData.email || profileData.email,
    };

    setSaving(true);

    console.log("Token:", token);
console.log("URL:", UPDATE_PROFILE_API);
console.log("Datos enviados:", dataToSend);

    fetch(UPDATE_PROFILE_API, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(dataToSend),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("No se pudo actualizar el perfil.");
        }

        return res.json();
      })
      .then((updatedData) => {
        onSave({
          firstname: updatedData.firstname || formData.firstname,
          lastname: updatedData.lastname || formData.lastname,
          email: updatedData.email || formData.email,
        });
      })
      .catch(() => {
        setError("No se pudo actualizar el perfil.");
      })
      .finally(() => {
        setSaving(false);
      });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Editar perfil
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Podés cambiar solo los datos que necesites.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-3 py-1 text-xl text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
          >
            ×
          </button>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-500">
                Nombre
              </label>

              <input
                name="firstname"
                type="text"
                value={formData.firstname}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-500">
                Apellido
              </label>

              <input
                name="lastname"
                type="text"
                value={formData.lastname}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-500">
              Email
            </label>

            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-500">
              Rol
            </label>

            <input
              type="text"
              value={formData.role}
              disabled
              className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-500 outline-none"
            />

            <p className="mt-2 text-xs text-gray-500">
              El rol no se puede modificar desde esta sección.
            </p>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-500">
              Contraseña
            </label>

            <input
              type="password"
              value="********"
              disabled
              className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-500 outline-none"
            />

            <p className="mt-2 text-xs text-gray-500">
              La contraseña no se puede modificar desde esta sección.
            </p>
          </div>

          <div className="mt-8 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:opacity-50"
            >
              {saving ? "Guardando..." : "Guardar cambios"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditProfileData;
