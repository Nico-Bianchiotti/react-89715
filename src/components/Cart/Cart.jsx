import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import CartItem from "../CartItem/CartItem";

const Cart = () => {
  const { cart, getTotal, totalQuantity, clearCart } = useCart();

  const total = getTotal();

  if (totalQuantity === 0) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <h1>🛒 No hay items en el carrito</h1>
        <Link to="/" className="cart-btn">
          Volver a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      
      {cart.map((item) => (
        <CartItem key={item.id} {...item} />
      ))}

      <h3 style={{ textAlign: "center" }}>
        Total: $ {total}
      </h3>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        
        <button
          className="cart-btn cart-btn--danger"
          onClick={clearCart}
        >
          Limpiar carrito
        </button>

        <Link
          to="/checkout"
          className="cart-btn cart-btn--success"
        >
          Finalizar compra
        </Link>

      </div>
    </div>
  );
};

export default Cart;