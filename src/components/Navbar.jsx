import { Link } from "react-router-dom";
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { setSearchTerm } from "../features/products/productSlice";
import { logout } from "../features/auth/authSlice";
import { useState } from "react";

function Navbar() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    dispatch(setSearchTerm(value));
  };

  const handleLogout = () => {
    dispatch(logout());
    setSearch("");
    dispatch(setSearchTerm(""));
  };

  return (
    <nav className="bg-white shadow-md">
      {/* Top Row */}
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <Link to="/" className="text-2xl font-bold text-green-600">
          e-Shop
        </Link>

        {/* Search */}
        <div className="flex items-center border rounded-md px-3 py-1 w-1/3">
          <input
            type="text"
            placeholder="Search product"
            value={search}
            onChange={handleSearch}
            className="w-full outline-none text-sm"
          />
          <FaSearch className="text-gray-500" />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-5">
          <Link to="/cart" className="flex flex-col items-center text-xl">
            <FaShoppingCart />
            {cartItems.length > 0 && (
              <span className="text-xs text-gray-600">{cartItems.length} items</span>
            )}
          </Link>

          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="text-sm text-red-600 hover:underline"
            >
              Logout
            </button>
          ) : (
            <Link to="/login" className="text-sm hover:text-green-600">
              Login | Register
            </Link>
          )}

          <FaUser className="text-xl cursor-pointer" />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="border-t">
        <div className="flex justify-center gap-10 py-3 text-sm font-medium">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
