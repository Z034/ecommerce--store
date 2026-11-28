import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus } from "lucide-react";
import ProductCard from "./ProductCard";
import ProductFormModal from "./ProductFormModal";
import {
  fetchProducts,
  selectProducts,
  selectProductsStatus,
  selectProductsError,
} from "../store/productsSlice";
import { selectUser } from "../store/authSlice";

function ProductList({ search }) {
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const status = useSelector(selectProductsStatus);
  const error = useSelector(selectProductsError);
  const user = useSelector(selectUser);

  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [editing, setEditing] = useState(null);

  const allCategories = [...new Set(products.map((p) => p.category))];
  const categories = ["All", ...allCategories];
  const q = search.trim().toLowerCase();

  const activeCategory = categories.includes(category) ? category : "All";

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch =
      q === "" ||
      p.name.toLowerCase().includes(q) ||
      (p.artist || "").toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const visible = [...filtered].sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    if (sort === "az") return a.name.localeCompare(b.name);
    return 0;
  });

  if (status === "failed") {
    return (
      <section className="collection" id="collection">
        <div className="state-msg error">
          <p>{error}</p>
          <button onClick={() => dispatch(fetchProducts())}>Try again</button>
        </div>
      </section>
    );
  }

  if (status === "idle" || (status === "loading" && products.length === 0)) {
    return (
      <section className="collection" id="collection">
        <div className="grid" aria-busy="true" aria-label="Loading the collection">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="skeleton-card" />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="collection" id="collection">
      <div className="toolbar">
        <div className="filters">
          {categories.map((c) => (
            <button
              key={c}
              className={c === activeCategory ? "tab active" : "tab"}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="toolbar-right">
          {user && (
            <button className="btn-add" onClick={() => setEditing("new")}>
              <Plus size={16} />
              <span>Add a painting</span>
            </button>
          )}
          <select
            className="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort paintings"
          >
            <option value="default">Sort: Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="az">Title: A to Z</option>
          </select>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="empty">No painting matches your search.</p>
      ) : (
        <div className="grid">
          {visible.map((p) => (
            <ProductCard key={p._id} product={p} onEdit={setEditing} />
          ))}
        </div>
      )}

      {editing && user && (
        <ProductFormModal
          key={editing === "new" ? "new" : editing._id}
          product={editing === "new" ? null : editing}
          categories={allCategories}
          onClose={() => setEditing(null)}
        />
      )}
    </section>
  );
}

export default ProductList;