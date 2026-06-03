import Button from "./Button";

export default function AppCard({
    head,
  title,
  description,
  image,
  buttonText,
  bullets = [],
}) {
  return (
    <div className="w-full bg-gray-100 rounded-xl shadow-md overflow-hidden p-5 relative">

      {/* 3 Dot Menu (Top Right) */}
      <div className="absolute top-4 right-4 cursor-pointer text-gray-500 hover:text-gray-800">
        ...
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-gray-800 mb-4">
        {head}
      </h3>

      {/* Content Row */}
      <div className="flex gap-5 items-start">

        {/* Left Image */}
        <div className="w-64 h-32 flex-shrink-0">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover rounded-lg"
          />
        </div>

        {/* Right Content */}
        <div className="flex-1">

          {/* Description */}
          <p className="text-sm text-gray-600">
            {title}<br></br>
            {description}
          </p>

          {/* Bullet Points */}
          <ul className="mt-3 space-y-1 text-sm text-gray-600">
            {bullets.map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-gray-500 mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Button */}
          <div className="mt-4">
            <Button text={buttonText} />
          </div>

        </div>
      </div>
    </div>
  );
}