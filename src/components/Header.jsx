import { Bell, Search } from "lucide-react";
import Logo from "../assets/icons/Icon.jpg";
import { Link } from "react-router-dom";


function Header() {
  return (
    <header className="fixed top-0 left-0 w-full h-14 z-50 bg-[#1f1f1f] border-b border-gray-700 flex items-center justify-between px-4">

      {/* LEFT LOGO */}
      <div className="flex items-center gap-2">
        <div className="bg-white p-1 rounded">
          <img
            src="https://cdn-icons-png.flaticon.com/512/5968/5968919.png"
            alt="Shopify"
            className="w-5 h-5"
          />
        </div>

        <span className="text-white font-semibold text-sm">
          <Link to="/" className="text-white font-semibold text-sm">
            Shopify
          </Link>
        </span>
      </div>

      {/* SEARCH */}
      <div className="flex-1 max-w-xl mx-6 hidden md:block">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search"
            className="w-full bg-[#2d2d2d] border border-gray-600 rounded-md pl-10 pr-4 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-3">

        {/* ICON BUTTON */}
        <button className="w-8 h-8 bg-[#2d2d2d] rounded-md flex items-center justify-center hover:bg-[#3d3d3d]">
          <img src={Logo} alt="icon" className="w-5 h-5" />
        </button>

        {/* NOTIFICATION */}
        <button className="w-8 h-8 bg-[#2d2d2d] rounded-md flex items-center justify-center hover:bg-[#3d3d3d]">
          <Bell size={16} className="text-white" />
        </button>

        {/* USER */}
        <div className="bg-[#2d2d2d] rounded-md px-3 py-1 flex items-center gap-2 cursor-pointer">
          <div className="w-6 h-6 rounded bg-green-600 flex items-center justify-center text-xs font-bold text-white">
            S
          </div>

          <span className="text-white text-sm hidden sm:block">
            Stellar Interiors
          </span>
        </div>

      </div>
    </header>
  );
}

export default Header;