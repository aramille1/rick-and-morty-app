import { Check } from "lucide-react";
import Image from "next/image";

export default function ProgramFitSection() {
  const benefits = [
    "You feel stuck in a job that no longer gives you meaning or joy?",
    "You are dreaming of starting your own business — with more freedom over how, when, and where you work?",
    "You have plenty of ideas (or none at all) and don't know where to begin?",
    "You want to create something that truly reflects your values, preferences, and personality?",
    "You are looking for a path that keeps you inspired and committed long-term — not just another short-lived project?"
  ];

  return (
    <section className="min-h-screen flex flex-col lg:flex-row">
      {/* Left side - Forest image */}
      <div className="lg:w-2/5 relative min-h-[50vh] lg:min-h-screen">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80")`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/30 to-transparent"></div>
        </div>
      </div>

      {/* Right side - Content */}
      <div className="lg:w-3/5 bg-gray-50 flex items-center justify-center p-6 md:p-8 lg:p-12 xl:p-16">
        <div className="max-w-2xl w-full">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-8 lg:mb-12 leading-tight">
            This program could be a great
            <br className="hidden sm:block" />
            fit for you if...
          </h2>

          <div className="space-y-6 lg:space-y-8 mb-8 lg:mb-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3 lg:gap-4">
                <div className="flex-shrink-0 w-5 h-5 lg:w-6 lg:h-6 rounded-full bg-red-500 flex items-center justify-center mt-1">
                  <Check className="w-3 h-3 lg:w-4 lg:h-4 text-white stroke-[3]" />
                </div>
                <p className="text-gray-700 text-base lg:text-lg leading-relaxed">
                  {benefit}
                </p>
              </div>
            ))}
          </div>

          <div className="mb-8 lg:mb-12">
            <p className="text-gray-800 text-base lg:text-lg leading-relaxed font-medium">
              Together, we'll explore and shape the business that's truly meant for 
              you — built from your personality, strengths, and values, from A to Z.
            </p>
          </div>

          <button className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 lg:px-8 py-3 lg:py-4 rounded-lg text-base lg:text-lg transition-colors duration-200 shadow-lg hover:shadow-xl w-full sm:w-auto">
            Book your free clarity call
          </button>
        </div>
      </div>
    </section>
  );
}