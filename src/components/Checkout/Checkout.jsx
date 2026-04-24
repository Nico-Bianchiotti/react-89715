import { useState } from "react";
import { useCart } from "../../context/CartContext";

const Checkout = () => {
  const [orderCreated, setOrderCreated] = useState(false);

  const { cart, totalQuantity, getTotal, clearCart } = useCart();
  const total = getTotal();

  const createOrder = () => {
    const order = {
      buyer: {
        name: "Cliente",
      },
      items: cart,
      totalQuantity,
      total,
      date: new Date(),
    };

    console.log("Orden generada:", order);

    setOrderCreated(true);
    clearCart();
  };

  if (orderCreated) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <h1>✅ Compra realizada</h1>
        <p>Gracias por tu compra</p>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Checkout</h1>

      {cart.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>Cantidad: {item.quantity}</p>
          <p>Precio: ${item.price}</p>
        </div>
      ))}

      <h2>Total: ${total}</h2>

      <button onClick={createOrder}>
        Finalizar compra
      </button>
    </div>
  );
};

export default Checkout;