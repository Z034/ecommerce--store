import { useDispatch, useSelector } from "react-redux";
import { Heart, Plus } from "lucide-react";
import { addToCart } from "../store/cartSlice";
import { toggleFavorite } from "../store/favoritesSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const isFav = useSelector((state) =>
    state.favorites.ids.includes(product._id)
  );

  const meta = [product.year, product.size || "50 × 60 cm"]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="artwork">
      <div className="frame-wrap">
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
        <button className="add" onClick={() => dispatch(addToCart(product))}>
          <span>Add to cart</span>
          <Plus size={16} />
        </button>
      </div>
    </article>
  );
}

export default ProductCard;