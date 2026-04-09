import React from "react";
import { FaBox, FaTruck, FaMoneyBillWave, FaBuilding } from "react-icons/fa";

const HowItWorks = () => {
  const steps = [
    {
      icon: <FaBox />,
      title: "Booking Pick & Drop",
      description:
        "Schedule parcel pickup easily and deliver safely to your customers.",
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Cash on Delivery",
      description:
        "Collect payments securely after successful deliveries.",
    },
    {
      icon: <FaTruck />,
      title: "Delivery Hub",
      description:
        "Parcels are processed and routed quickly through our smart hubs.",
    },
    {
      icon: <FaBuilding />,
      title: "SME & Corporate",
      description:
        "Advanced logistics solutions for business and bulk deliveries.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="mb-16 max-w-xl">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
            How It Works
          </h2>
          <p className="text-gray-500 mt-4">
            Simple, fast and efficient process to manage your deliveries
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">

          {steps.map((step, index) => (
            <div
              key={index}
              className="group relative bg-white border border-gray-100 rounded-2xl p-6 transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Step Number */}
              <div className="absolute -top-4 left-6 bg-blue-600 text-white text-xs px-3 py-1 rounded-full shadow-md">
                Step {index + 1}
              </div>

              {/* Icon */}
              <div className="mb-5">
                <div className="w-14 h-14 flex items-center justify-center text-xl text-blue-600 bg-blue-100 rounded-xl group-hover:scale-110 transition">
                  {step.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-500 leading-relaxed">
                {step.description}
              </p>

              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-blue-500/10 to-transparent blur-xl"></div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default HowItWorks;