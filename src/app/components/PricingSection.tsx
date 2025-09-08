"use client";

import { useState } from "react";
import { Check, CheckCircle, CircleQuestionMark } from "lucide-react";
import { getPricingTiers } from "../data/pricing";
import CustomButton from "./CustomButton";

const PricingSection = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section className="p-8 mb-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center space-x-4 mb-16 justify-center">
          <span
            className={`text-md font-semibold transition-colors ${!isAnnual ? "text-gray-900" : "text-gray-500"}`}
          >
            Monthly
          </span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className={`bg-pink-600 cursor-pointer relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-all duration-200 ease-in-out ${
                isAnnual ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
          <span
            className={`text-md font-semibold transition-colors ${isAnnual ? "text-gray-900" : "text-gray-500"}`}
          >
            Annual
          </span>

          <span className="bg-amber-300 text-black text-xs px-2 py-1 rounded-md font-medium">
            save 50% yearly
          </span>
        </div>

        <div className="flex max-w-4xl mx-auto items-start">
          {getPricingTiers(isAnnual).map((tier, index) => (
            <div
              key={index}
              className={`bg-white border-2 border-gray-200 rounded-b-2xl p-12 relative flex-1 ${
                tier.isPopular ? "border-pink-500" : ""
              }
              ${index === 0 ? "rounded-l-2xl shadow-xl -mr-[2px] z-10" : ""}
              ${index === 1 ? "rounded-r-2xl" : ""}
            `}
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-orange-200 text-pink-600 px-5 py-3 rounded-full text-md font-bold">
                  {tier.dailyPrice}
                </span>
              </div>

              <div className="text-center mb-6">
                <h3 className="text-4xl font-bold text-gray-900 mb-4">
                  {tier.name}
                </h3>
                <div className="mb-6">
                  {tier.originalPrice && (
                    <span className="text-xl text-gray-500 line-through mr-2">
                      {tier.originalPrice}
                    </span>
                  )}
                  <span className="text-3xl font-bold text-gray-900">
                    {tier.price}
                  </span>
                  <span className="text-lg text-gray-600 ml-2">/month</span>
                </div>
                <hr className="mb-6" />
                {tier.description && (
                  <p className="text-gray-600 text-md mb-6">
                    {tier.description}
                  </p>
                )}
                <CustomButton variant="primary" size="md" className="w-full">
                  {tier.cta}
                </CustomButton>
              </div>
              <ul className="space-y-3 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center justify-between"
                  >
                    <span className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </span>
                    <CircleQuestionMark
                      size={18}
                      className="text-gray-400 flex-shrink-0"
                    />
                  </li>
                ))}
              </ul>
              {tier.viewAllBenefits && (
                <div className="text-center">
                  <a
                    href="#"
                    className="text-pink-600 hover:text-pink-700 text-md font-semibold"
                  >
                    {tier.viewAllBenefits}
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
