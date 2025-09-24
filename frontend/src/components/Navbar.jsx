import React from "react";
import { Search, MapPin, ChevronDown, ShoppingCart, User2 } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { cart } = useCart();

  return (
    <header className="bg-[#0f0f10] text-white sticky top-0 z-50 shadow-lg">
      {/* Dark bike theme */}
      {/* Top Row */}
      <div className="container mx-auto px-4 py-2 grid grid-cols-12 gap-3 items-center">
        {/* Logo */}
        <div
          className="col-span-2 flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/home")}
        >
          <div className="text-2xl font-black">DRIP</div>
        </div>

        {/* Delivery Location */}
        <div className="hidden lg:flex col-span-2 items-center gap-2 text-gray-200 hover:text-white cursor-pointer">
          <MapPin className="w-5 h-5" />
          <div className="leading-tight">
            <div className="text-xs text-gray-300">Deliver to</div>
            <div className="text-sm font-semibold">Your Location</div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="col-span-8 lg:col-span-6">
          <div className="flex bg-white/95 rounded-md overflow-hidden shadow-inner">
            <button className="hidden md:flex items-center gap-1 px-3 bg-gray-100 text-gray-700 text-sm border-r">
              All <ChevronDown className="w-4 h-4" />
            </button>
            <input
              type="text"
              placeholder="Search for products, brands and more"
              className="flex-1 px-3 py-2 text-gray-900 outline-none"
            />
            <button className="px-4 bg-[#ff6a00] text-white hover:bg-[#ff7f22]">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Account / Orders / Cart */}
        <div className="col-span-2 lg:col-span-2 flex items-center justify-end gap-6">
          <Link to="/login" className="text-sm">
            <div className="flex items-center gap-2">
              <User2 className="w-5 h-5" />
              <div className="leading-tight hidden lg:block">
                <div className="text-xs text-gray-300">Hello, Sign in</div>
                <div className="font-semibold">Account & Lists</div>
              </div>
            </div>
          </Link>
          <button className="hidden lg:block text-sm">
            <div className="leading-tight">
              <div className="text-xs text-gray-300">Returns</div>
              <div className="font-semibold">& Orders</div>
            </div>
          </button>
          <button onClick={() => navigate("/cart")} className="relative">
            <ShoppingCart className="w-7 h-7" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#ff6a00] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Secondary Row (Categories) */}
      <div className="bg-[#141418] text-sm border-t border-white/5">
        <div className="container mx-auto px-4 py-2 flex items-center gap-6 overflow-x-auto scrollbar-hide">
          <button className="font-semibold">All</button>
          {[
            "Mobiles",
            "Fashion",
            "Electronics",
            "Home",
            "Beauty",
            "Appliances",
            "Books",
            "Toys",
            "Two Wheelers",
            "Grocery",
            "Best Sellers",
            "Deals",
          ].map((c) => (
            <button
              key={c}
              className="text-gray-300 hover:text-white whitespace-nowrap"
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
