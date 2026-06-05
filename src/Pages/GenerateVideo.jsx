import VideoGeneratorCard from "../components/VedioGeneratorCard";
import ProductTable from "../components/ProductTable";

export default function GenerateVideo() {
    return (
        <div className="p-6 space-y-6">

            {/* HEADER */}
            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Video Generation
                </h1>
            </div>

            {/* VIDEO CARD */}
            <VideoGeneratorCard />

            {/* TABLE SECTION */}
            <div className="bg-white p-4 rounded-xl shadow space-y-4">

                {/* TOP BUTTONS */}
                <div className="flex items-center justify-left">



                    <div className="flex gap-3">

                        {/* Generate AI Video Button */}
                        <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition">
                            Generate AI Video
                        </button>

                        {/* View AI Video Button */}
                        <button className="px-4 py-2 bg-gray-800 text-white text-sm rounded-lg hover:bg-gray-900 transition">
                            View AI Video
                        </button>

                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow">
                    <ProductTable />
                </div>

            </div>
        </div>
    );
}