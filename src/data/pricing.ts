import type { IPricing } from "../types";

export const pricingData: IPricing[] = [
  {
    name: "Starter",
    price: 9,
    period: "500 credits",
    features: [
      "50 Premium AI Thumbnails",
      "Best for starters",
      "Access to all AI models",
      "No watermark on downloads",
      "High-quality",
      "Commercial usage allowed",
      "Credits never expire",
    ],
    mostPopular: false,
  },
  {
    name: "Pro",
    price: 79,
    period: "1100 credits",
    features: [
      "110 Premium AI Thumbnails",
      "Best for intermediate",
      "Access to all AI models",
      "No watermark on downloads",
      "High-quality",
      "Commercial usage allowed",
      "Credits never expire",
    ],
    mostPopular: true,
  },
  {
    name: "Enterprise",
    price: 199,
    period: "month",
    features: [
      "280 Premium AI Thumbnails",
      "Best for professionals",
      "Access to all AI models",
      "No watermark on downloads",
      "High-quality output",
      "Commercial usage allowed",
      "Credits never expire",
    ],
    mostPopular: false,
  },
];
