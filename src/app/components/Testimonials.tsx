import { Star } from "lucide-react";

const Testimonials = () => {
  return (
    <section className="py-6 px-8">
      <div className="max-w-6xl mx-auto">
        <img src="https://cdn-cdahj.nitrocdn.com/UpBIwlpZxVKaCSxNxPFyrgjxpDMdppJI/assets/images/optimized/rev-f1f8e08/www.pathsocial.com/wp-content/uploads/2021/09/circle_ui.svg" />
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-center mb-4">
            <p className="font-bold text-gray-900 text-2xl flex items-center">
              @modernfit
              <img
                className="w-6 h-6 ml-2"
                alt="check"
                src="https://cdn-cdahj.nitrocdn.com/UpBIwlpZxVKaCSxNxPFyrgjxpDMdppJI/assets/images/optimized/rev-f1f8e08/www.pathsocial.com/wp-content/uploads/2021/09/check.svg"
              />
            </p>
          </div>

          <blockquote className="text-center text-xl text-gray-500 mb-8 leading-relaxed">
            &ldquo;We&apos;ve been using Path Social since we started our
            business 2 years ago with 100 followers. Now we&apos;ve hit 40k
            followers and our engagement has been crazy. We get dozens of DMs
            everyday from followers asking about our fitness plans. It
            definitely feels like Path is a part of our team!&rdquo;
          </blockquote>

          <div className="border-b border-gray-400 mb-8">
            <div className="h-2 w-24 bg-gradient-to-r from-pink-600 to-orange-600 mx-auto"></div>
          </div>

          <div className="flex items-center space-x-2 justify-center mb-4">
            <img
              alt="united-states"
              className="w-8 h-8"
              src="https://cdn-cdahj.nitrocdn.com/UpBIwlpZxVKaCSxNxPFyrgjxpDMdppJI/assets/images/optimized/rev-f1f8e08/www.pathsocial.com/wp-content/uploads/2021/09/united-states.svg"
            />
            <span className="text-2xl text-gray-900 font-bold">
              Warren, Co-Founder
            </span>
          </div>

          <div className="flex text-white items-center space-x-2 justify-center">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="bg-green-400 rounded-md p-2 items-center space-x-2"
              >
                <Star key={i} size={18} className="fill-current" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
