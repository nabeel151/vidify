

export default function PlanHeader() {
  return (
    <div className="flex items-start justify-between w-full">

      {/* Left side (stacked vertically) */}
      <div className="flex flex-col gap-1">
        
        {/* Title */}
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-gray-800">
            Video Generator
          </h2>
          <span className="text-gray-400 text-xs">ⓘ</span>
        </div>

        {/* Plan info moved BELOW */}
        <div className="flex flex-col text-xs text-gray-500">
          <span>
            Current Plan: <span className="font-medium text-gray-700">Explorer  <span>-2 AI Videos / Month</span> </span>
          </span>
        
        </div>

      </div>

      {/* Right side */}
      

    </div>
  );
}