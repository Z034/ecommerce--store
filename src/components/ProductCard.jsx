import { useDispatch, useSelector } from "react-redux";
import { Heart, Plus, Pencil, Trash2 } from "lucide-react";
import { addToCart } from "../store/cartSlice";
import { toggleFavorite } from "../store/favoritesSlice";
import { selectUser } from "../store/authSlice";
import { deleteProduct } from "../store/productsSlice";
import { showNotice } from "../store/uiSlice";


function ProductCard({ product, onEdit }) {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const isFav = useSelector((state) =>
    state.favorites.ids.includes(product._id)
  );

  const soldOut = product.stock === 0;
  const meta = [product.year, product.size || "50 × 60 cm"]
    .filter(Boolean)
    .join(" · ");

  const onDelete = async () => {
    if (!window.confirm(`Delete "${product.name}" from the gallery?`)) return;
    try {
      await dispatch(deleteProduct(product._id)).unwrap();
      dispatch(
        showNotice({ message: `"${product.name}" was deleted`, type: "success" })
      );
    } catch (message) {
      const text = typeof message === "string" ? message : "Could not delete";
      if (text.startsWith("Not authorized")) return;
      dispatch(showNotice({ message: text, type: "error" }));
    }
  };

  return (
    <article className="artwork">
      <div className="frame-wrap">
        {user && (
          <div className="admin-actions">
            <button
              aria-label="Edit painting"
              title="Edit"
              onClick={() => onEdit(product)}
            >
              <Pencil size={16} />
            </button>
            <button
              className="danger"
              aria-label="Delete painting"
              title="Delete"
              onClick={onDelete}
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}

        <div className="frame">
          <div className="mat">
            <img src={product.imageUrl} alt={product.name} />
          </div>
        </div>
        <button
          className={isFav ? "fav active" : "fav"}
          aria-label="Add to favorites"
          onClick={() => dispatch(toggleFavorite(product._id))}
        >
          <Heart size={22} fill={isFav ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="info">
        <span className="artist">{product.artist || product.category}</span>
        <h3>{product.name}</h3>
        <p className="meta">{meta}</p>
        <p className="price">{product.price.toLocaleString("fr-FR")} DA</p>
        <button
          className="add"
          disabled={soldOut}
          onClick={() => dispatch(addToCart(product))}
        >
          <span>{soldOut ? "Sold out" : "Add to cart"}</span>
          {!soldOut && <Plus size={16} />}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;