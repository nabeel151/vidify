export default function SubcriptionPlan() {
  return (
    <div className="space-y-4">

      {/* HEADER */}
      <div>
        <h1 className="text-xl font-semibold">
          Power Up Your Store With Premium Features
        </h1>
        <p className="text-gray-500 text-xs mt-1">
          Choose a pricing plan that meets your needs!
        </p>
      </div>

      {/* FREE PLAN */}
      <div className="bg-white p-4 rounded-lg shadow-sm border flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-semibold text-sm">Free</h2>
            <span className="text-[10px] bg-green-100 text-green-600 px-2 py-0.5 rounded-full">
              Active
            </span>
          </div>

          <p className="text-gray-500 text-xs mt-1">
            Make 2 AI videos per month
          </p>
        </div>

        <button className="px-3 py-1.5 text-xs bg-gray-100 rounded-md hover:bg-gray-200">
          Choose Free
        </button>
      </div>

      {/* PRICING CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Creator */}
        <div className="bg-white p-4 rounded-lg shadow-sm border">
          <h3 className="font-semibold text-sm">Creator</h3>

          <p className="text-gray-500 text-xs mt-1">
            20 videos per month
          </p>

          <div className="text-xl font-bold mt-3">
            $20<span className="text-xs text-gray-500">/m</span>
          </div>

          <button className="mt-4 w-full py-1.5 text-xs border rounded-md hover:bg-gray-50">
            Choose Plan
          </button>
        </div>

        {/* Scale (Highlighted) */}
        <div className="bg-white p-4 rounded-lg shadow-md border border-black">
          <h3 className="font-semibold text-sm">Scale</h3>

          <p className="text-gray-500 text-xs mt-1">
            40 videos per month
          </p>

          <div className="text-xl font-bold mt-3">
            $40<span className="text-xs text-gray-500">/m</span>
          </div>

          <button className="mt-4 w-full py-1.5 text-xs bg-black text-white rounded-md hover:bg-gray-800">
            Choose Plan
          </button>
        </div>

        {/* Mastery */}
        <div className="bg-white p-4 rounded-lg shadow-sm border">
          <h3 className="font-semibold text-sm">Mastery</h3>

          <p className="text-gray-500 text-xs mt-1">
            60 videos per month
          </p>

          <div className="text-xl font-bold mt-3">
            $60<span className="text-xs text-gray-500">/m</span>
          </div>

          <button className="mt-4 w-full py-1.5 text-xs border rounded-md hover:bg-gray-50">
            Choose Plan
          </button>
        </div>

      </div>
    </div>
  );
}