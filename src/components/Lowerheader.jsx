import Logo from "../assets/validify-logo.png"; // your logo path

function LowerHeader() {
  return (
    <div className="w-full bg-white border-b border-gray-200 px-6 py-3 flex items-center">
      
      {/* Left Logo */}
      <div className="flex items-center gap-2">
        <img
          src={Logo}
          alt="Validify Logo"
          className="h-8 w-auto object-contain"
        />
        <span className="text-lg font-semibold text-gray-800">
          Validify
        </span>
      </div>

      {/* Optional Center Links (if needed later) */}
      <div className="ml-10 hidden md:flex gap-6 text-sm text-gray-600">
        <a href="#" className="hover:text-black">Dashboard</a>
        <a href="#" className="hover:text-black">Reports</a>
        <a href="#" className="hover:text-black">Settings</a>
      </div>

    </div>
  );
}

export default LowerHeader;