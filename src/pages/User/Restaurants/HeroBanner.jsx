import React from "react";
import { Search } from "lucide-react";

export default function HeroBanner() {
  return (
    <div className="w-full relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="relative h-[500px]">
        <img
          src="../../../../src/assets/banner.jpg"
          alt="Restaurant ambiance"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
        {/* Heading */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight text-balance">
            Discover Amazing Restaurants
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto text-pretty">
            Find the perfect dining experience near you with personalized recommendations
          </p>
        </div>

        {/* Search Box */}
        <div className="w-full max-w-2xl animate-slide-up">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="w-full pl-14 pr-6 py-5 rounded-2xl text-base md:text-lg bg-white/95 backdrop-blur-sm border border-white/20 shadow-2xl placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-orange-500/30 focus:border-orange-500 transition-all duration-300"
              placeholder="Search restaurants, cuisines, locations..."
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl shadow-lg shadow-orange-500/30 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]">
              Search
            </button>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <span className="text-white/70 text-sm">Popular:</span>
            {["Italian", "Japanese", "Mexican", "Indian"].map((cuisine) => (
              <button
                key={cuisine}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white text-sm font-medium rounded-xl border border-white/20 transition-all duration-200 hover:scale-105"
              >
                {cuisine}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
