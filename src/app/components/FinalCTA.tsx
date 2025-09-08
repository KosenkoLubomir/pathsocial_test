import { ArrowRight, Users } from "lucide-react";
import CustomButton from "./CustomButton";

const FinalCTA = () => {
  return (
    <section className="p-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-5 gap-12 items-center">
          <div
            className="col-span-3 flex items-end justify-end"
            style={{
              backgroundImage:
                "url('https://cdn-cdahj.nitrocdn.com/UpBIwlpZxVKaCSxNxPFyrgjxpDMdppJI/assets/images/optimized/rev-f1f8e08/www.pathsocial.com/wp-content/uploads/2022/02/get_started_img@2x.webp')",
              backgroundSize: "contain",
              backgroundPosition: "bottom left",
              backgroundRepeat: "no-repeat",
              minHeight: "440px",
            }}
          >
            <div className="bg-white rounded-xl shadow-lg py-4 max-w-sm">
              <div className="flex items-center p-2">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  <img
                    alt="marian"
                    src="https://cdn-cdahj.nitrocdn.com/UpBIwlpZxVKaCSxNxPFyrgjxpDMdppJI/assets/images/optimized/rev-f1f8e08/www.pathsocial.com/wp-content/uploads/elementor/thumbs/marian@2x-pjwplw8atnb6qmw5tzk2g1a7py58zci3m720q6xvxo.webp"
                  />
                </div>

                <p className="font-semibold text-gray-900 text-lg">
                  @MarianFowler
                </p>
              </div>
              <blockquote className="bg-gradient-to-b from-orange-600 to-pink-600 p-6 text-md text-white leading-relaxed">
                "Very helpful customer service! Path Social has helped me get
                users to my page and interact with my content!"
              </blockquote>
            </div>
          </div>

          <div className="col-span-2 text-left">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Real and Organic Followers
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Path Social will work with any niche with our proprietary
              targeting platform, including yours!
            </p>
            <CustomButton
              variant="primary"
              size="lg"
              className="flex items-center justify-center gap-2"
            >
              Get Started
            </CustomButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
