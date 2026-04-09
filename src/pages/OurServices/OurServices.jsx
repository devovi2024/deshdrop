import React from "react";
import {
  FaShippingFast,
  FaMapMarkedAlt,
  FaWarehouse,
  FaHeadset,
} from "react-icons/fa";

const OurServices = () => {
  const services = [
    {
      icon: <FaShippingFast />,
      title: "Fast Delivery",
      description:
        "Quick, reliable delivery that keeps your customers satisfied every time.",
    },
    {
      icon: <FaMapMarkedAlt />,
      title: "Live Tracking",
      description:
        "Monitor your parcels in real-time with precise location updates.",
    },
    {
      icon: <FaWarehouse />,
      title: "Smart Logistics",
      description:
        "Optimized warehousing and distribution for seamless operations.",
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      description:
        "Always-on support team ready to assist whenever you need.",
    },
    {
      icon: <FaShippingFast />,
      title: "Express Shipping",
      description:
        "Lightning-fast delivery for urgent and priority shipments.",
    },
    {
      icon: <FaMapMarkedAlt />,
      title: "Nationwide Coverage",
      description:
        "We deliver everywhere with a strong and reliable network.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#061a14] to-[#0c2e24]">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Our Premium Services
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Powerful logistics solutions crafted to deliver speed, reliability, and excellence.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 text-center transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:border-emerald-400/40"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-emerald-400/10 to-transparent blur-xl"></div>

              {/* Icon */}
              <div className="relative flex justify-center mb-5">
                <div className="text-2xl text-emerald-400 bg-emerald-400/10 p-4 rounded-xl group-hover:scale-110 transition">
                  {service.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-white mb-2">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default OurServices;