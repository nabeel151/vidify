import InfoItem from "./InfoItem";

export default function InfoCard() {
  const items =  [
    {
      title: "Documentation",
      description:
        "Read our step-by-step guidelines to explore and master every Vidify feature.",
      icon: "doc",
    },
    {
      title: "Support",
      description:
        "Our team is always ready to help reach out anytime to solve any issue.",
      icon: "support",
    },
    {
      title: "Vidify Walkthrough",
      description:
        "Book a session with our experts and learn how to get the most out of Vidify.",
      icon: "video",
    },
  ];

  return (
    <div className="w-full bg-gray-100  rounded-xl p-6 shadow-md">
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-gray-800">
          Drive More Sales with Vidify AI Product Videos
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Transform product marketing & your brand presence with stunning videos.
        </p>
      </div>

      {/* Items */}
      <div className="space-y-3">
        {items.map((item, index) => (
          <InfoItem
            key={index}
            title={item.title}
            description={item.description}
            icon={item.icon}
          />
        ))}
      </div>
    </div>
  );
}