import { Check, Minus } from "lucide-react";
import { Feature } from "../types";
import React from "react";

const FeaturesTable = () => {
  const features: Feature[] = [
    {
      title: "AI Profile Review",
      description:
        "We use Artifical Intelligence algorithms to review your profile to determine your audience and highest engaging followers.",
      core: true,
      elite: true,
    },
    {
      title: "Influencer Shout-outs",
      description:
        "Based on your niche, targeting filters, and our AI Profile Review, we'll regularly post shoutouts to your content from our 13,000+ influencers.",
      core: true,
      elite: true,
      category: "Targeting Features",
    },
    {
      title: "Email Newsletters",
      description:
        "Based on your niche, targeting filters, and our AI Profile Review, we'll include your content in our Daily Newsletters and Weekly Digests to 9MM+ subscribers.",
      core: true,
      elite: true,
      category: "Targeting Features",
    },
    {
      title: "Relevant Hashtags",
      description:
        "Define relevant hashtags you want to target and we'll find users who are interested in those specific categories",
      core: true,
      elite: true,
      category: "Targeting Features",
    },
    {
      title: "Activity Log",
      description:
        "Keep track of all the activity Path Social generates on your account, including shoutouts, newsletter sends, outreach, and much more.",
      core: true,
      elite: true,
      category: "Targeting Features",
    },
    {
      title: "Real-Time Analytics",
      description:
        "Gain access to a comprehensive dashboard to analyze your follower growth, engagement, content, and so much more.",
      core: true,
      elite: true,
      category: "Targeting Features",
    },
    {
      title: "Engagement Sources",
      description:
        "View top channels your profile visitors are coming from to determine the best sources of followers.",
      core: true,
      elite: true,
      category: "Targeting Features",
    },
    {
      title: "Path Social Advanced AI",
      description:
        "Gain exclusive features and insights to boost your Instagram growth.",
      core: false,
      elite: true,
      category: "Elite Only Features",
    },
    {
      title: "Manual Targeting Review",
      description:
        "In additional to Advanced AI targeting, our team will analyze your content, followers, engagement, comments, niche, and competitors to personalize your growh strategy",
      core: false,
      elite: true,
      category: "Elite Only Features",
    },
    {
      title: "Ludicrous Growth",
      description:
        "Get 5-10x more shoutouts, email sends, and targeted audiences to maximize speed in your Instagram growth strategy.",
      core: false,
      elite: true,
      category: "Elite Only Features",
    },
    {
      title: "24/7 Premium Support",
      description:
        "Reach our Los Angeles based experts anytime, anywhere you prefer.",
      core: false,
      elite: true,
      category: "Elite Only Features",
    },
    {
      title: "Dedicated Account Success Manager",
      description:
        "Every Elite profile is assigned to a dedicated senior Account Success Manager who leads the strategy for your Instagram growth.",
      core: false,
      elite: true,
      category: "Elite Only Features",
    },
    {
      title: "Growth Expert Insights",
      description:
        "Reach our specialized Instagram growth strategy team for insights and recommendations tailored to your account.",
      core: false,
      elite: true,
      category: "Elite Only Features",
    },
    {
      title: "Beta Features",
      description:
        "Be the first to access new features designed to help your organic Instagram growth.",
      core: false,
      elite: true,
      category: "Elite Only Features",
    },
    {
      title: "Path Social Exclusive Invites",
      description:
        "Free invitations to Path Social seminars, webinars, and industry expert events to network, learn state of the art strategies, and learn industry secrets.",
      core: false,
      elite: true,
      category: "Elite Only Features",
    },
    {
      title: "Be a part of the family",
      description:
        "Every customer is a part of our family here at Path Social. Our mission is to help you grow, and we'll go the length to get you there ❤️",
      core: true,
      elite: true,
    },
  ];

  return (
    <section className="py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-12 py-8 text-left text-3xl bg-slate-900 font-semibold text-white">
                What&apos;s Included
              </th>
              <th className="px-12 py-8 text-left text-3xl font-bold text-white bg-slate-900">
                Core
                <div className="h-2 w-32 mt-4 bg-gradient-to-r from-pink-600 to-orange-600"></div>
              </th>
              <th className="px-12 py-8 text-left text-3xl font-bold text-white bg-slate-900">
                Elite
                <div className="h-2 w-32 mt-4 bg-gradient-to-r from-pink-600 to-orange-600"></div>
              </th>
            </tr>
          </thead>
          <tbody className="border-t border-l border-r border-gray-200">
            {(() => {
              const rows: React.ReactElement[] = [];
              let currentCategory = "";

              features.forEach((feature, index) => {
                if (feature.category !== currentCategory) {
                  currentCategory = feature.category || "";
                  if (currentCategory) {
                    rows.push(
                      <tr
                        key={`category-${currentCategory}`}
                        className="border-b border-gray-200 bg-gray-100"
                      >
                        <td colSpan={3} className="px-12 py-4">
                          <h3 className="text-xl font-bold text-gray-800">
                            {currentCategory}
                          </h3>
                        </td>
                      </tr>
                    );
                  }
                }

                rows.push(
                  <tr key={index} className="border-b border-gray-200">
                    <td className="px-12 py-6">
                      <div>
                        <h3 className="text-xl font-medium text-gray-900 mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {feature.description}
                        </p>
                      </div>
                    </td>
                    <td className="px-12 py-6 text-white text-center">
                      {feature.core ? (
                        <div className="inline-flex p-1 bg-green-400 rounded-full">
                          <Check size={20} className="mx-auto" />
                        </div>
                      ) : (
                        <div className="inline-flex p-1 bg-gray-300 rounded-full">
                          <Minus size={20} className="mx-auto" />
                        </div>
                      )}
                    </td>
                    <td className="px-12 py-6 text-white text-center">
                      {feature.elite ? (
                        <div className="inline-flex p-1 bg-green-400 rounded-full">
                          <Check size={20} className="mx-auto" />
                        </div>
                      ) : (
                        <div className="inline-flex p-1 bg-gray-300 rounded-full">
                          <Minus size={20} className="mx-auto" />
                        </div>
                      )}
                    </td>
                  </tr>
                );
              });

              return rows;
            })()}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default FeaturesTable;
