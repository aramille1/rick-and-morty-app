import React from 'react';

const ConsultationSteps = () => {
  const steps = [
    {
      number: "1",
      title: "Initial Consultation",
      description: "Gemeinsam stellen wir dir ein auf dich und deine individuellen Bedürfnisse zugeschnittenes Paket zusammen. Du kannst kombinieren aus den Bereichen:"
    },
    {
      number: "2", 
      title: "Initial Consultation",
      description: "Gemeinsam stellen wir dir ein auf dich und deine individuellen Bedürfnisse zugeschnittenes Paket zusammen. Du kannst kombinieren aus den Bereichen:"
    },
    {
      number: "3",
      title: "Initial Consultation", 
      description: "Gemeinsam stellen wir dir ein auf dich und deine individuellen Bedürfnisse zugeschnittenes Paket zusammen. Du kannst kombinieren aus den Bereichen:"
    }
  ];

  return (
    <div className="bg-slate-900 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16">
          <div className="mb-6">
            <span className="text-gray-300 text-base sm:text-lg font-medium">Getting started</span>
            <div className="w-16 sm:w-20 h-0.5 bg-red-500 mt-2"></div>
          </div>
          <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide">
            What to do now:
          </h1>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="bg-gray-50 p-6 sm:p-8 rounded-none shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="mb-4 sm:mb-6">
                <span className="text-5xl sm:text-6xl lg:text-7xl font-light text-red-500 leading-none">
                  {step.number}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">
                {step.title}
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button className="bg-red-500 hover:bg-red-600 text-white font-medium px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
            Book your free clarity call
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConsultationSteps;