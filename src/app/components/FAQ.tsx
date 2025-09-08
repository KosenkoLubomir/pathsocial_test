"use client";

import { useState } from "react";
import { ChevronDown, Plus, Minus } from "lucide-react";
import { FAQ } from "../types";

const FAQComponent = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const faqData: FAQ[] = [
    {
      question: "Is there any risk to my account?",
      answer:
        "Unlike Instagram \"growth tools\", we don't ask for your Instagram password and we don't use any automation or mass following to get you followers and engagement. We only use organic promotion through influencers, publications, and our in-house platform, so there's no risk to your account.",
    },
    {
      question: "How are you different from other services?",
      answer:
        "Any service that asks for your Instagram password or uses any kind of automation or bots is violating Instagram Terms of Service and puts your account at risk of permaban. We never ask for your Instagram password, and only do manual, organic outreach and promotion to build real, long-lasting, high engaging followers.",
    },
    {
      question: "Do you follow / unfollow?",
      answer:
        "Nope, and that violates Instagram Terms of Service. We don't log into your account, we're not a bot or an automation tool, we're a social media agency and a team of strategists who promote your profile organically through our influencers and our platform.",
    },
    {
      question: "Will I lose my followers if I cancel?",
      answer:
        "Nope! You won't lose any followers after cancelling. We get you organic followers who like your content and follow you because they want to!",
    },
    {
      question: "How fast will I see results?",
      answer:
        "Our team works everyday, so you'll start growing within 2 days, and fully ramping up after around a week. If not, we'll happily give you a refund!",
    },
    {
      question: "Are the followers real?",
      answer:
        "We don't know what fake followers are here. We only use organic outreach to get you engaged Instagram followers who are interested in your profile and content.",
    },
    {
      question: "Who uses this?",
      answer:
        "We've successfully built Instagram communities for brands, celebrities, influencers, local businesses, retail stores, tech companies, and so much more. As long as you're on Instagram, we can and will help you grow.",
    },
    {
      question: "Will Path Social work for my niche or industry?",
      answer:
        "Yep, we've built a proprietary AI audience targeting algorithm that helps us determine what types of audiences are best for your brand. We also have a network of tens of thousands of influencers across hundreds of niches. As long as there's folks on Instagram interested in your content, we'll track them down for you.",
    },
    {
      question: "What's required on my end?",
      answer:
        "We just need to know your handle, and what type kind of audience you're going after. After that, just sit back and let our team handle the rest!",
    },
  ];

  return (
    <section className="p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-medium text-gray-900 mb-4">
            Everything You Need to Know
          </h2>
          <p className="text-xl text-gray-600">
            Still have questions? Don't hesitate to email or start a live chat
            with us!
          </p>
        </div>

        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div key={index}>
              <button
                className="bg-white rounded-lg border border-gray-500 overflow-hidden cursor-pointer text-gray-900 hover:bg-gray-50 transition-colors w-full p-6 text-left flex items-center justify-between"
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
              >
                <h3 className="text-lg font-semibold pr-4">{faq.question}</h3>
                <div className="transition-transform duration-300 ease-in-out">
                  {openFAQ === index ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>

              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  openFAQ === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="p-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQComponent;
