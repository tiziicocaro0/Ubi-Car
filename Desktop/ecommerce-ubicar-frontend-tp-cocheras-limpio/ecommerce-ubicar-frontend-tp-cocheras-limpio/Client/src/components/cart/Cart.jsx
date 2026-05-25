import { useEffect, useState } from "react"

import CartItem from "./CartItem.jsx"
import CartSummary from "./CartSummary.jsx"
import CartTimer from "./CartTimer.jsx"

import BackButton from "../BackButton.jsx"

const API = "http://localhost:4002/cart"

export default function Cart() {

  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [timeLeft, setTimeLeft] = useState(15 * 60)

  // TIMER
  useEffect(() => {

    const timer = setInterval(() => {

      setTimeLeft((prev) => {

        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }

        return prev - 1

      })

    }, 1000)

    return () => clearInterval(timer)

  }, [])

  // TRAER CARRITO
  useEffect(() => {

    const token = localStorage.getItem("token")

    fetch(API, {
      method: "GET",

      headers: {
        Authorization: `Bearer ${token}`,
      },

    })

      .then((res) => {

        if (!res.ok) {
          throw new Error("Error al obtener carrito")
        }

        return res.json()

      })

      .then((data) => {
  if (Array.isArray(data)) {
    setCartItems(data)
  } else if (Array.isArray(data.items)) {
    setCartItems(data.items)
  } else {
    setCartItems([])
  }
})

      .catch((error) => {

        console.error(error)

        alert("No se pudo cargar el carrito.")

      })

      .finally(() => {
        setLoading(false)
      })

  }, [])

  // ELIMINAR DEL CARRITO
  function handleRemove(id) {

    const token = localStorage.getItem("token")

    fetch(`${API}/${id}`, {

      method: "DELETE",

      headers: {
        Authorization: `Bearer ${token}`,
      },

    })

      .then((res) => {

        if (!res.ok) {
          throw new Error("Error al eliminar")
        }

        setCartItems((prev) =>
          prev.filter((item) => item.id !== id)
        )

      })

      .catch(() => {
        alert("No se pudo eliminar del carrito.")
      })

  }

  // PRECIO FINAL
  function getFinalPrice(item) {

    if (item.discountActive) {

      return item.price -
        (item.price * item.discountPercentage) / 100

    }

    return item.price

  }

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const subtotal = Array.isArray(cartItems)
  ? cartItems.reduce((total, item) => total + getFinalPrice(item), 0)
  : 0

  const serviceFee = subtotal * 0.1

  const total = subtotal + serviceFee

  // LOADING
  if (loading) {

    return (

      <main className="p-10">

        <h1 className="text-3xl font-bold">
          Cargando carrito...
        </h1>

      </main>

    )

  }

  return (

    <main className="max-w-7xl mx-auto px-8 py-8">

      <div className="mb-6">
        <BackButton />
      </div>

      <div className="flex items-center justify-between mb-10">

        <h1 className="text-4xl font-bold text-gray-900">
          Tu carrito
        </h1>

        <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
          {cartItems.length} cocheras
        </span>

      </div>

      <CartTimer
        minutes={minutes}
        seconds={seconds}
      />

      <div className="grid grid-cols-[1fr_380px] gap-10">

        <section className="space-y-6">

          {cartItems.map((item) => (

            <CartItem
              key={item.id}
              item={item}
              finalPrice={getFinalPrice(item)}
              onRemove={handleRemove}
            />

          ))}

        </section>

        <CartSummary
          subtotal={subtotal}
          serviceFee={serviceFee}
          total={total}
        />

      </div>

    </main>

  )

}