import React from "react";
import { Shield, Truck, Wrench, RefreshCw } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Warranty & Safety",
    desc: "Comprehensive coverage for every ride.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Doorstep delivery within 48 hours.",
  },
  {
    icon: Wrench,
    title: "Pro Assembly",
    desc: "Expert build & tune by certified techs.",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    desc: "Hassle-free 7 day returns.",
  },
];

const FeatureGrid = () => {
  return (
    <section className="bg-white">
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="p-6 rounded-xl border bg-gray-50 hover:bg-white hover:shadow transition"
          >
            <Icon className="text-[#ff6a00]" />
            <h4 className="mt-3 font-semibold text-gray-900">{title}</h4>
            <p className="text-sm text-gray-600 mt-1">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureGrid;
