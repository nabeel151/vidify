import { ChevronLeft, ChevronRight } from "lucide-react";

export default function AppCard({
  heading,
  title,
  description,
  image,
  bullets,
  buttonText,
  onNext,
  onPrev,
}) {
  return (
    <div className="bg-gray-100 rounded-xl shadow-md p-5 relative w-full h-[300px] flex flex-col justify-between">

      {/* Heading */}
      <h2 className="text-lg font-bold mb-2">
        {heading}
      </h2>

      {/* Content */}
      <div className="flex gap-4 flex-1 overflow-hidden">

        {/* Image */}
        <img
          src={image}
          alt={title}
          className="w-96 h-full object-cover rounded flex-shrink-0"
        />

        {/* Text */}
        <div className="flex flex-col flex-1 overflow-hidden">

          <h3 className="text-md font-semibold line-clamp-1">
            {title}
          </h3>

          <p className="text-gray-600 text-sm mt-1 line-clamp-2">
            {description}
          </p>

          <ul className="mt-2 space-y-1 text-xs text-gray-700 list-disc pl-4">
            {bullets.slice(0, 3).map((item, index) => (
              <li key={index} className="line-clamp-1">
                {item}
              </li>
            ))}
          </ul>

          <button className="mt-auto px-3 py-1.5 bg-black text-white text-sm rounded w-fit">
            {buttonText}
          </button>

        </div>
      </div>

      {/* Arrows */}
      <div className="absolute bottom-3 right-3 flex gap-2">
        <button
          onClick={onPrev}
          className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100"
        >
          <ChevronLeft size={16} />
        </button>

        <button
          onClick={onNext}
          className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100"
        >
          <ChevronRight size={16} />
        </button>
      </div>

    </div>
  );
}