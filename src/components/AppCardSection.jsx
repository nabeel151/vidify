import AppCard from "./AppCard";
import ProductImage from "../assets/icons/image 148.svg";

export default function AppCardSection() {
  return (
    <div className="max-w-4xl mx-auto p-4">

      <AppCard
        head="Other apps from Storware"
        title="BetterDocs for Shopify – Advanced Knowledge Base App"
        description="Boost customer satisfaction with AI-powered FAQ system."
        image={ProductImage}
        buttonText="Get Started"
        bullets={[
          "Create high-performing docs & FAQs with AI",
          "Enable live chat and instant answers",
          "Customize knowledge base easily",
          "Track performance with analytics",
        ]}
      />

    </div>
  );
}