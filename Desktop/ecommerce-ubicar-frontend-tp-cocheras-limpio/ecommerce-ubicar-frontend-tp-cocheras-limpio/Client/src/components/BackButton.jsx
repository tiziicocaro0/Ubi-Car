import { useNavigate } from "react-router-dom"
import { IoArrowBack } from "react-icons/io5"

function BackButton() {

  const navigate = useNavigate()

  return (
    <div className="mb-8">
    <button
      onClick={() => navigate(-1)}
      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-600 shadow-sm ring-1 ring-gray-200 transition hover:bg-blue-50 hover:text-blue-700 hover:ring-blue-200"
    >
      <IoArrowBack className="text-2xl" />

      <span className="font-medium">
        Volver
      </span>
    </button>
    </div>
  )
}

export default BackButton;