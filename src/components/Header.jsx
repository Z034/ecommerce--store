import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Search, Heart, ShoppingBag, User, LogOut } from "lucide-react";
import Logo from "./Logo";
import { selectCartCount } from "../store/cartSlice";
import { selectUser, logout } from "../store/authSlice";

function Header({ search, onSearch, onOpenCart, onOpenAuth }) {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const cartCount = useSelector(selectCartCount);
  const favCount = useSelector((state) => state.favorites.ids.length);
  const user = useSelector(selectUser);

  return (
    <header className="header">
      <a className="logo" href="#top">
        <Logo />
      </a>

      <div className="nav-actions">
        <input
          className={open ? "search-input open" : "search-input"}
          type="search"
          placeholder="Search a painting or an artist..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
        <button
          className="icon-btn"
          aria-label="Search"
          onClick={() => setOpen(!open)}
        >
          <Search size={20} />
        </button>
        <button className="icon-btn" aria-label="Favorites">
          <Heart size={20} />
          {favCount > 0 && <span className="count">{favCount}</span>}
        </button>

        {user ? (
          <div className="user-chip">
            <span title={user.email}>{user.name.split(" ")[0]}</span>
            <button
              className="icon-btn"
              aria-label="Log out"
              onClick={() => dispatch(logout())}
            >
              <LogOut size={20} />
            </button>
          </div>
        ) : (
          <button className="icon-btn" aria-label="Sign in" onClick={onOpenAuth}>
            <User size={20} />
          </button>
        )}

        <button className="icon-btn" aria-label="Cart" onClick={onOpenCart}>
          <ShoppingBag size={20} />
          <span className="count plain">({cartCount})</span>
        </button>
      </div>
    </header>
  );
}

export default Header;