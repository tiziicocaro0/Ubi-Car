function handleAddToCart(e, productId) {

  e.stopPropagation()

  const token = localStorage.getItem("token")

  fetch("http://localhost:4002/cart/add", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify({
      productId: productId,
    }),
  })

    .then((res) => {

      if (!res.ok) {
        throw new Error("Error al agregar")
      }

      return res.json()

    })

    .then(() => {
      alert("Agregado al carrito")
    })

    .catch(() => {
      alert("No se pudo agregar")
    })
}