import { PricingTier } from "../types";

export const pricingData = [
  {
    name: "Instagram Elite",
    description:
      "The best way to grow quickly and with more advanced targeting. Ideal for fast growing influencers and brands.",
    features: [
      "2,500 - 3,500 Real Followers /mo",
      "Everything in Core",
      "Path Social Advanced AI",
      "Manual Targeting Review",
      "Ludicrous Growth",
      "24/7 Premium Support",
      "Dedicated Account Success Manager",
      "Growth Expert Insights",
      "Beta Features",
      "Path Social Exclusive Invites",
    ],
    isPopular: true,
    cta: "Start Growing Today",
    viewAllBenefits: "View all benefits",
  },
  {
    name: "Instagram Core",
    description:
      "A great way to start growing your account organically. Ideal for personal profiles and small businesses.",
    features: [
      "1,000 - 2,000 Followers /mo",
      "AI Profile Review",
      "Targeting Features",
      "Influencer Shout-outs",
      "Email Newsletters",
      "Relevant Hashtags",
      "Activity Log",
      "Real-Time Analytics",
      "Engagement Sources",
    ],
    cta: "Start Growing Today",
    viewAllBenefits: "View all benefits",
  },
];

export const pricingConfig = {
  annual: {
    core: {
      price: "$49",
      originalPrice: "$79",
      dailyPrice: "$1.63 Per day",
    },
    elite: {
      price: "$69",
      originalPrice: "$99",
      dailyPrice: "$2.30 Per day",
    },
  },
  monthly: {
    core: {
      price: "$79",
      originalPrice: undefined,
      dailyPrice: "$2.63 Per day",
    },
    elite: {
      price: "$99",
      originalPrice: undefined,
      dailyPrice: "$3.30 Per day",
    },
  },
};

export const getPricingTiers = (isAnnual: boolean): PricingTier[] => {
  const config = isAnnual ? pricingConfig.annual : pricingConfig.monthly;

  return pricingData.map((tier, index) => {
    const tierConfig = index === 0 ? config.core : config.elite;

    return {
      ...tier,
      price: tierConfig.price,
      originalPrice: tierConfig.originalPrice,
      billing: "per month",
      dailyPrice: tierConfig.dailyPrice,
    };
  });
};
