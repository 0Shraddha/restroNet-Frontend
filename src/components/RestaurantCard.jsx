import React from "react";
import { MapPin, Clock, Star, Phone, ArrowRight } from 'lucide-react';
import { Link } from "react-router-dom";

const RestaurantCard = ({ restaurant }) => {
  return (
    <div className="col-span-12 md:col-span-6 lg:col-span-4">
      <Link to={`/restaurant/?id=${restaurant._id}`} className="block">
        <article className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-gray-200 transition-all duration-300 overflow-hidden group">
          {/* Image Container */}
          <div className="relative h-52 overflow-hidden">
            <img
              src={restaurant.images[0]}
              alt={restaurant.restaurant_name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Rating Badge */}
            <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-lg transition-transform duration-300 group-hover:scale-105">
              <Star size={14} className="text-amber-500 fill-amber-500" />
              <span className="font-bold text-sm text-gray-900">{restaurant.rating || "0.0"}</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-orange-600 transition-colors duration-200">
              {restaurant.restaurant_name}
            </h3>
            
            <p className="text-gray-500 text-sm leading-relaxed min-h-[40px] line-clamp-2 mb-4">
              {restaurant.description}
            </p>

            {/* Info Items */}
            <div className="space-y-2.5 mb-4">
              <div className="flex items-center text-gray-600 text-sm">
                <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center mr-3">
                  <MapPin size={14} className="text-orange-600" />
                </div>
                <span className="line-clamp-1">{restaurant.restaurant_location}</span>
              </div>

              <div className="flex items-center text-gray-600 text-sm">
                <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center mr-3">
                  <Clock size={14} className="text-orange-600" />
                </div>
                <span>{restaurant.hours || "00:00"}</span>
              </div>

              <div className="flex items-center text-gray-600 text-sm">
                <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center mr-3">
                  <Phone size={14} className="text-orange-600" />
                </div>
                <span>{restaurant.restaurant_contact}</span>
              </div>
            </div>

            {/* CTA */}
            <div className="flex items-center justify-end pt-4 border-t border-gray-100">
              <span className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold text-sm group/btn">
                View Details
                <ArrowRight size={16} className="transition-transform duration-200 group-hover/btn:translate-x-1" />
              </span>
            </div>
          </div>
        </article>
      </Link>
    </div>
  );
};

export default RestaurantCard;
