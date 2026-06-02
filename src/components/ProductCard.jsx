import ProductImageIcon from "../assets/icons/Frame 2147223772.svg";

export default function ProductCard() {
  return (
    <div className="w-full bg-white rounded-xl shadow-md p-5 flex items-center gap-4">
      {/* Left Image */}
      <img
        src={ProductImageIcon}
        alt="product"
        className="w-20 h-20 object-contain"
      />

      {/* Right Content */}
      <div className="flex-1">
        <h2 className="text-lg font-semibold text-gray-800">
          Generate Stunning AI Videos from Product Image
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Transform your product images into engaging AI-powered videos in seconds.
        </p>
      </div>
    </div>
  );
}