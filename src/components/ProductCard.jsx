import Button from "./Button";

export default function ProductCard({
  title,
  paragraph,
  image,
  buttonText,
}) {
  return (
    <div className="w-full bg-gray-100 rounded-xl shadow-md overflow-hidden flex">

      {/* Left Image (Cover) */}
      <div className="w-40 sm:w-48 h-auto">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Content */}
      <div className="flex-1 p-5">

        {/* Title */}
        <h2 className="text-lg font-bold text-gray-800">
          {title}
        </h2>

        {/* Paragraph */}
        <p className="text-sm text-gray-600 mt-2">
          {paragraph}
        </p>

        {/* Button */}
        <div className="mt-4">
          <button className="px-4 py-2 bg-black text-white rounded-lg text-sm">
            {buttonText}
          </button>
        </div>

      </div>
    </div>
  );
}