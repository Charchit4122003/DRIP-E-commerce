import React from "react";

const Hero = () => {
  return (
    <section className="relative bg-[#0b0b0c] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,106,0,0.15),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(255,106,0,0.08),transparent_40%)]" />
      <div className="container mx-auto px-4 py-16 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="uppercase tracking-widest text-xs text-white/70 mb-3">
              New season drop
            </p>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Vanquish Comp Carbon
            </h1>
            <p className="mt-4 text-white/80 max-w-xl">
              Engineered for speed and precision. Carbon frame, aggressive
              geometry, and unmatched control on any trail.
            </p>
            <div className="mt-8 flex gap-4">
              <button className="px-6 py-3 rounded-md bg-[#ff6a00] hover:bg-[#ff7f22] text-white font-semibold">
                Shop Now
              </button>
              <button className="px-6 py-3 rounded-md border border-white/20 hover:border-white/40">
                Explore Models
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#ff6a00]/20 rounded-full blur-2xl" />
            <img
              src="https://images.unsplash.com/photo-1605719124110-1c7b86e9daa9?q=80&w=1600&auto=format&fit=crop"
              alt="Featured Bike"
              className="w-full h-auto rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
