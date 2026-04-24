import "./Item.css";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { decreaseStock } from "../../asyncMock";

const Item = ({ product }) => {
  const { addItem } = useCart();

  const inStock = product.stock > 0;

  const handleAddToCart = () => {
    addItem(product, 1);
    decreaseStock(product.id, 1);
  };

  return (
    <article className="item-card">
      <div className="item-card__image-wrap">
        <img src={product.img} alt={product.name} />
      </div>

      <div className="item-card__body">
        <span className="item-card__category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p className="item-card__price">
          ${product.price}
        </p>

        <p className={`item-card__stock ${inStock ? "" : "is-empty"}`}>
          {inStock ? `Stock: ${product.stock}` : "Sin stock"}
        </p>

        <button
          className="item-card__cta"
          onClick={handleAddToCart}
          disabled={!inStock}
        >
          Agregar al carrito
        </button>

        <Link
          className="item-card__cta"
          to={`/detail/${product.id}`}
        >
          Ver detalle
        </Link>
      </div>
    </article>
  );
};

export default Item;