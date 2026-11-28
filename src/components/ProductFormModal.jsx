import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { X } from "lucide-react";
import { createProduct, updateProduct } from "../store/productsSlice";
import { showNotice } from "../store/uiSlice";


const emptyForm = {
  name: "",
  artist: "",
  year: "",
  description: "",
  price: "",
  category: "",
  imageUrl: "",
  stock: "",
};

const toForm = (p) =>
  p
    ? {
        name: p.name || "",
        artist: p.artist || "",
        year: p.year ?? "",
        description: p.description || "",
        price: p.price ?? "",
        category: p.category || "",
        imageUrl: p.imageUrl || "",
        stock: p.stock ?? "",
      }
    : emptyForm;

function ProductFormModal({ product, categories, onClose }) {
  const dispatch = useDispatch();
  const isEdit = Boolean(product);
  const [form, setForm] = useState(toForm(product));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const price = Number(form.price);
    const stock = Number(form.stock);

    if (
      !form.name.trim() ||
      !form.description.trim() ||
      !form.category.trim() ||
      !form.imageUrl.trim()
    ) {
      setError("Name, description, category and image are required");
      return;
    }
    if (form.price === "" || Number.isNaN(price) || price < 0) {
      setError("Price must be a number, zero or more");
      return;
    }
    if (form.stock === "" || !Number.isInteger(stock) || stock < 0) {
      setError("Stock must be a whole number, zero or more");
      return;
    }
    if (form.year !== "" && !Number.isInteger(Number(form.year))) {
      setError("Year must be a whole number");
      return;
    }

    const payload = {
      name: form.name.trim(),
      artist: form.artist.trim(),
      year: form.year === "" ? undefined : Number(form.year),
      description: form.description.trim(),
      price,
      category: form.category.trim(),
      imageUrl: form.imageUrl.trim(),
      stock,
    };

    setSaving(true);
    try {
      if (isEdit) {
        await dispatch(
          updateProduct({ id: product._id, data: payload })
        ).unwrap();
        dispatch(
          showNotice({ message: `"${payload.name}" was updated`, type: "success" })
        );
      } else {
        await dispatch(createProduct(payload)).unwrap();
        dispatch(
          showNotice({ message: `"${payload.name}" was added`, type: "success" })
        );
      }
      onClose();
    } catch (message) {
      setError(typeof message === "string" ? message : "Could not save");
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal wide"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <h2>{isEdit ? "Edit painting" : "Add a painting"}</h2>
          <button className="icon-btn" aria-label="Close" onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        <form className="auth-form" onSubmit={onSubmit} noValidate>
          <div className="form-grid">
            <div className="span-2">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" value={form.name} onChange={onChange} />
            </div>

            <div>
              <label htmlFor="artist">Artist (optional)</label>
              <input id="artist" name="artist" value={form.artist} onChange={onChange} />
            </div>
            <div>
              <label htmlFor="year">Year (optional)</label>
              <input id="year" name="year" type="number" value={form.year} onChange={onChange} />
            </div>

            <div>
              <label htmlFor="category">Category</label>
              <input
                id="category"
                name="category"
                list="category-list"
                value={form.category}
                onChange={onChange}
              />
              <datalist id="category-list">
                {categories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>
            <div>
              <label htmlFor="price">Price (DA)</label>
              <input id="price" name="price" type="number" min="0" value={form.price} onChange={onChange} />
            </div>

            <div>
              <label htmlFor="stock">Stock</label>
              <input id="stock" name="stock" type="number" min="0" value={form.stock} onChange={onChange} />
            </div>
            <div>
              <label htmlFor="imageUrl">Image path or URL</label>
              <input
                id="imageUrl"
                name="imageUrl"
                placeholder="/images/my-painting.jpeg"
                value={form.imageUrl}
                onChange={onChange}
              />
            </div>

            <div className="span-2">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                rows="3"
                value={form.description}
                onChange={onChange}
              />
            </div>
          </div>

          {form.imageUrl && (
            <img className="form-preview" src={form.imageUrl} alt="Preview" />
          )}

          {error && <p className="auth-error">{error}</p>}

          <button className="auth-submit" type="submit" disabled={saving}>
            {saving ? "Saving..." : isEdit ? "Save changes" : "Add to the gallery"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ProductFormModal;