import React from 'react'
import { useState, useEffect } from 'react';
import EditProfileModal from './EditProfileData';


const ProfileInfo = ({ user }) => {

    const [isModalOpen, setIsModalOpen] = useState(false);

  const [profileData, setProfileData] = useState({
    firstname: user.firstname || "",
    lastname: user.lastname || "",
    email: user.email || "",
    role: user.role || "USER",
    password: "********",
  });


const infoItems = [
    {
      label: "Nombre completo",
      value: `${profileData.firstname} ${profileData.lastname}`,
    },
    {
      label: "Email",
      value: profileData.email,
    },
    {
      label: "Rol",
      value: profileData.role,
    },
    {
      label: "Contraseña",
      value: profileData.password,
    },
  ];

   const handleSaveProfile = (updatedData) => {
    setProfileData({  ...profileData,
      ...updatedData,
      password: "********",
   });
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Información personal
            </h1>

            <p className="mt-1 text-gray-500">
              Gestioná tus datos de identidad y contacto.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="rounded-xl bg-blue-700 px-5 py-2 font-semibold text-white transition hover:bg-blue-800"
          >
            Editar perfil
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {infoItems.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-gray-200 bg-gray-50 p-4"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                {item.label}
              </p>

              <p className="mt-2 font-semibold text-gray-900">
                {item.value || "No informado"}
              </p>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <EditProfileModal
          profileData={profileData}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveProfile}
        />
      )}
    </>
  )
}

export default ProfileInfo
