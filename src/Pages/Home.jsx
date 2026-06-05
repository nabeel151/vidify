import VideoGeneratorCard from "../components/VedioGeneratorCard";
import PageHeader from "../components/PageHeader";
import ProductCard from "../components/ProductCard";
import ProductImage from "../assets/icons/Frame 2147223772.svg";
import ItemImage from "../assets/icons/Frame 60545.svg";
import InfoCard from "../components/InfoCard";
import AppCard from "../components/AppCardSection";
import BookImage from "../assets/icons/Frame 60544.svg";

export default function Home() {
  return (
    <div className="min-h-screen bg-white flex flex-col">

      <PageHeader />

      {/* GLOBAL WIDTH WRAPPER */}
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">

        <VideoGeneratorCard />

        <ProductCard
          title="Generate Stunning AI-Videos From Product Images"
          paragraph="Turn your product images into scroll-stopping marketing videos in seconds. Just upload images; we'll add dynamic animations and effects for a high-converting result."
          image={ProductImage}
          buttonText="Generate AI Video"
        />

        <InfoCard />

        <ProductCard
          title="Want To Schedule a call?"
          paragraph="We have marketing experts ready to help build your video marketing strategy and guide you in scaling your store with video. Want to book a one-to-one session? It’s FREE!."
          image={ItemImage}
          buttonText="Talk to Vidify Expert"
        />

        {/* App Card (NOW SAME WIDTH AS OTHERS) */}
        <AppCard />

        <ProductCard
          title="Get our free Shopify SEO guide"
          paragraph="Grab your copy today & discover the secrets to optimizing your Shopify store for search engines"
          image={BookImage}
          buttonText="Get the free eBook"
        />

      </div>
    </div>
  );
}