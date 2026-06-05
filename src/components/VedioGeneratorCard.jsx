import PlanHeader from "./PlanHeader";
import Button from "./Button";


export default function VideoGeneratorCard() {
  return (
    <div className="w-full bg-gray-100 rounded-xl shadow-md p-5 ">

      {/* Top row: Header + Button */}
      <div className="flex items-start justify-between">
        {/* Left: Header */}
        <PlanHeader />

        {/* Right: Button (TOP RIGHT) */}
        <Button text="Upgrade Your Plan" />
      </div>

      {/* Progress Section */}
      <div className="mt-5">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>0/2 Videos</span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-500 h-2 rounded-full transition-all"
            style={{ width: "60%" }}
          />
        </div>

      </div>

    </div>
  );
}