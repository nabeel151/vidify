import VideoGeneratorCard from "../components/VedioGeneratorCard";
import ProductTable from "../components/ProductTable";

export default function GenerateVideo() {
  return (
    <div className="p-6 space-y-6">
      
      {/* HEADER */}
      <h1 className="text-2xl font-bold text-gray-800 mt-4">
        Video Generation
      </h1>

      {/* VIDEO CARD */}
      <VideoGeneratorCard />

      {/* TABLE SECTION */}
      <div className="bg-white rounded-xl shadow">
        <div className="p-4">
          <ProductTable />
        </div>
      </div>

    </div>
  );
}