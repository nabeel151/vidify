import PlanHeader from "./PlanHeader";
import ProgressBar from "./ProgressBar";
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

        <ProgressBar progress={70} />
      </div>

    </div>
  );
}