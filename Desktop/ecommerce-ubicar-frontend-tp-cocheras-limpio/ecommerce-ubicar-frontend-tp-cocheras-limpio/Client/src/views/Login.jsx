import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import BackButton from "../components/BackButton.jsx"

const API = "http://localhost:4002/api/v1/auth/authenticate"

const inputClass = `w-full border border-outline rounded-lg px-3 py-2.5  
  text-sm bg-surface text-on-surface outline-none
  focus:border-primary-btn focus:bg-white transition-colors`  //Para no repetir el mismo className en email y contraseña.

export default function Login({ setUser }) {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: "",
    password: "",
  })

  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  function handleChange(e) { //Esta función se ejecuta cada vez que escribís en un input.
    setForm({
      ...form, //El ...form significa: “dejá lo que ya estaba y modificá solo el campo que cambió”.
      [e.target.name]: e.target.value,
    })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError("")

    if (!form.email || !form.password) {
      setError("Completá todos los campos.")
      return
    }

    setLoading(true)

    fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Error al iniciar sesión")
        }

        return res.json()
      })
      .then((data) => {
        localStorage.setItem("token", data.access_token)

       setUser({
        firstname: data.firstname || "Usuario",
        lastname: data.lastname || "",
        role: data.role || "USER",
        email: data.email || form.email,
        });

        navigate("/")
      })
      .catch((error) => {
        setError("No se pudo conectar con el servidor.")
      })
      .finally(() => {
        setLoading(false)
      })
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-slate-50 px-4">

        <div className="absolute top-8 left-8">
          <BackButton />
        </div>
         <form
            onSubmit={handleSubmit}
            className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
        >
        <h1 className="mb-1 text-2xl font-bold text-gray-900">
             Iniciar sesión
        </h1>

        <p className="mb-6 text-sm text-gray-500">
          Ingresá con tus datos
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-sm text-red-700 mb-4">
            {error}
          </div>
        )}

        <div className="mb-3">
          <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-on-surface-variant">
            EMAIL
          </label>

          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Ingresá tu email"
            className={inputClass}
          />
        </div>

        <div className="mb-5">
          <label className="text-[11px] font-bold text-on-surface-variant tracking-wider block mb-1.5">
            CONTRASEÑA
          </label>

          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Ingresá tu contraseña"
            className={inputClass}
          />
        </div>

        <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-700 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800 disabled:opacity-50"
            >
            {loading ? "Ingresando..." : "Entrar"}
         </button>

        <p className="text-center text-sm text-muted mt-4">
          ¿No tenés cuenta?{" "}
          <Link
                to="/registro"
                className="font-semibold text-blue-700 hover:text-blue-900 hover:underline"
                >
                Registrate
            </Link>
        </p>
      </form>
    </main>
  )
}