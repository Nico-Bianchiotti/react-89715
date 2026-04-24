import { useCart } from "../../context/CartContext";
import { useState } from "react";
import { decreaseStock } from "../../asyncMock";
import "./ItemDetail.css";
import { Link } from "react-router-dom";

const ItemDetail = ({ product }) => {

  const { addItem } = useCart();

  const [stock, setStock] = useState(product.stock);

  if (!product) return null;

  const inStock = stock > 0;

  const handleAddToCart = () => {
    addItem(product, 1);

    decreaseStock(product.id, 1);

    setStock(prev => prev - 1);
  };

  return (
    <section className="detail">
      <div className="detail__media">
        <img src={product.img} alt={product.name} />
      </div>

      <div className="detail__info">
        <span className="detail__category">{product.category}</span>
        <h2>{product.name}</h2>
        <p className="detail__price">${product.price}</p>

        <p className={`detail__stock ${inStock ? "" : "is-empty"}`}>
          {inStock ? `Stock disponible: ${stock}` : "Sin stock"}
        </p>

        <p className="detail__description">{product.description}</p>

        <div className="detail__actions">
          <button
            onClick={handleAddToCart}
            className="detail__cta"
            disabled={!inStock}
          >
            {inStock ? "Agregar al carrito" : "No disponible"}
          </button>

          <Link className="detail__back" to="/">
            Seguir comprando
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ItemDetail;