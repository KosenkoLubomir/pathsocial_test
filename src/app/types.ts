export interface PricingTier {
  name: string;
  price: string;
  originalPrice?: string;
  billing: string;
  description?: string;
  dailyPrice?: string;
  features: string[];
  isPopular?: boolean;
  cta: string;
  viewAllBenefits?: string;
}

export interface Feature {
  title: string;
  description: string;
  core: boolean;
  elite: boolean;
  category?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
