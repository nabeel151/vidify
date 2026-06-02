import VideoGeneratorCard from "../components/VedioGeneratorCard";
import ProductImage from "../components/ProductsImage";
import PageHeader from "../components/PageHeader";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <PageHeader />

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
        <VideoGeneratorCard />
        <ProductImage />
      </div>
    </div>
  );
}