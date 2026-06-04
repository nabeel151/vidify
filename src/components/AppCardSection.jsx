import { useState } from "react";
import AppCard from "./AppCard";
import ProductImage from "../assets/icons/image 148.svg";
import ProductImage1 from "../assets/icons/image 149.svg";
import ProductImage2 from "../assets/icons/image 150.svg"
import ProductImage3 from "../assets/icons/Frame 2147224333.svg"

export default function AppCardSection() {
  const cards = [
    {
      title: "StoreFAQ-Product FAQ Builder",
      description: "Create FAQ pages or build individual product FAQS with Al to reduce support tickets and improve the customer experience.",
      image: ProductImage,
      bullets: [
        "Use the advanced Al Autowrite feature for writing FAQs instantly ",
        "Design the FAQ page with various customizations",
        "Drag & drop to add the StoreFAQ App block anywhere on a page ",
        "Export or import FAQs without any hassle",
      ],
    },
    {
      title: "EasyFlow Product Options",
      description: "EasyFlow is a Shopify app designed to enhance product customization and streamline the management of product options for online stores.",
      image: ProductImage1,
      bullets: [
        "Allows customers to personalize products with text, images, and more",
        "Dynamically shows or hides options based on customer selections",
        "Customers can upload files for personalized products",
        "Centralized management of all product options and variants",
      ],
    },
    {
      title: "TrustSync - Review Collection App",
      description: "Boost your business reputation by collecting reviews for Google Review, Trustpilot, Etsy & more while filtering out negative ratings.",
      image: ProductImage2,
      bullets: [
        "Collect customers' reviews via review collection emails ",
        "Auto-publish reviews on popular platforms",
        "Review Settings & Email Configurations",
        "Manage Negative Feedback while filtering out low ratings",
      ],
    },
    {
      title: "StoreSEO - AI SEO Agent",
      description: "StoreSEO is an AI-powered Shopify app to boost your store’s search engine rankings and organic traffic through AI SEO optimization.",
      image: ProductImage3,
      bullets: [
        "Improve ranking in search engines with Product SEO Optimizer & Blog SEO.",
        "Generate meta title, description, and tag with AI.",
        "AI Image Optimizer, Resizer Compressor and boost page speed & alt text image.",
        "Local SEO updates, Schema markup, Sitemaps & LLMs.txt for organic ranking boost",
      ],
    },
  ];

  const [currentCard, setCurrentCard] = useState(0);

  const nextCard = () => {
    setCurrentCard((prev) => (prev + 1) % cards.length);
  };

  const prevCard = () => {
    setCurrentCard((prev) =>
      prev === 0 ? cards.length - 1 : prev - 1
    );
  };

  return (
    <AppCard
      heading="Other apps from Storware"
      title={cards[currentCard].title}
      description={cards[currentCard].description}
      image={cards[currentCard].image}
      buttonText="Get Started"
      bullets={cards[currentCard].bullets}
      onNext={nextCard}
      onPrev={prevCard}
    />
  );
}