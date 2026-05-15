import React, { useState } from "react";
import { MapPin, UserRound, Clock, X } from "lucide-react";
import GoogleMapComponent from "../../../components/Map";
import { useTableFilter } from "../../../hooks/useTableFilter";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../../../components/common/Modal";
import GetPreferences from "../Preference/GetPreferenceForm";
import Search from "../../../components/ui/searchcontent";
import { useGetDiscoveryQuery } from "../../../state/restaurants/recommendationApiSlice";
import { useGetCuisinesQuery } from "../../../state/restaurants/cuisineApi";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import useUserLocation from "../../../hooks/useUserLocation";
import { useGetNearestRestaurantsQuery } from "../../../state/restaurants/restuarantApiSlice";

const userPreferences = {
  cuisines: ["Italian", "Japanese", "Nepalese"],
  distance: "5 km",
  category: ["Dinner", "Lunch"],
  tags: ["Romantic", "Outdoor Seating"],
};

const user = JSON.parse(localStorage.getItem('user'));

export default function DetailPageTest() {
  const { query, perPage, page, category, cuisine, setFilters } = useTableFilter();
  const navigate = useNavigate();

  const consumerId = JSON.parse(localStorage.getItem("user"))._id;
  const { data: restaurants, isLoading } = useGetDiscoveryQuery({
    id: consumerId,
    q: query,
    cusine: category,
    limit: 10,
    _perPage: perPage,
    _page: page,
    _category: category,
    cuisine: cuisine,
  });

  const { location: userLocation, error: locationError } = useUserLocation();
  const { data: nearestRestaurants, isNearestLoading } = useGetNearestRestaurantsQuery(
    userLocation
      ? { lat: userLocation?.lat, lon: userLocation?.lon, limit: 10 }
      : ""
  );
  const { data: allCuisines } = useGetCuisinesQuery();

  if (locationError) return <p>Could not get your location</p>;
  if (isNearestLoading) return <p>Loading nearest restaurants...</p>;

  const [filteredByPreferences] = useState(true);
  const [showPreferencesModal, setShowPreferencesModal] = useState(false);
  const [selectedCuisines, setSelectedCuisines] = useState([]);

  const restaurantList = restaurants?.data || [];
  const filteredRestaurants = restaurantList;

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Loading restaurants...</p>
        </div>
      </div>
    );
  }

  const handleCuisineFilter = (name) => {
    const cuisines = cuisine ? cuisine.split(",") : [];
    const updated = cuisines.includes(name)
      ? cuisines.filter((c) => c !== name)
      : [...cuisines, name];

    setFilters({
      cuisine: updated.join(","),
    });
  };

  const handleResetCuisine = () => {
    setFilters({
      cuisine: "",
    });
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 text-gray-900">
      {/* Sticky Header */}
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-lg border-b border-gray-100 shadow-sm">
        <div className="px-6 lg:px-8 py-4 flex items-center gap-4 flex-wrap">
          {/* Location Selector */}
          <div className="flex items-center gap-2 bg-gray-50 px-4 py-2.5 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors">
            <MapPin size={18} className="text-orange-600" />
            <select className="bg-transparent text-sm outline-none font-medium text-gray-700 cursor-pointer">
              <option>Kathmandu</option>
              <option>Lalitpur</option>
              <option>Bhaktapur</option>
            </select>
          </div>

          {/* Search Input */}
          <div className="flex items-center bg-gray-50 px-4 py-2.5 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors flex-1 min-w-[260px]">
            <Search tableFor={"Search for restaurants or cuisines"} />
          </div>

          {/* User Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger className="p-2.5 rounded-xl border-2 border-orange-200 bg-orange-50 cursor-pointer hover:bg-orange-100 hover:border-orange-300 transition-all duration-200">
              <UserRound size={20} className="text-orange-600" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-white border border-gray-200 shadow-xl rounded-xl p-1 min-w-[160px]">
              <DropdownMenuItem className="cursor-pointer rounded-lg hover:bg-gray-100 px-4 py-2.5 text-gray-700 font-medium">
                <Link to="/profile" className="w-full">Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  navigate("/consumer");
                  localStorage.removeItem("user");
                }}
                className="cursor-pointer rounded-lg hover:bg-red-50 px-4 py-2.5 text-red-600 font-medium"
              >
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Cuisine Filters */}
        <div className="px-6 lg:px-8 pb-4">
          <div className="flex flex-wrap items-center gap-3">
            {allCuisines?.data?.map((cuisineItem, i) => {
              const isActive = selectedCuisines.includes(cuisineItem.name);
              return (
                <button
                  key={i}
                  onClick={() => handleCuisineFilter(cuisineItem.name)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-orange-600 text-white shadow-lg shadow-orange-200/50"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {cuisineItem.name}
                </button>
              );
            })}

            {cuisine && (
              <button
                onClick={handleResetCuisine}
                className="px-4 py-2 text-sm font-medium bg-gray-900 hover:bg-gray-800 text-white rounded-xl transition-all duration-200 flex items-center gap-2"
              >
                <X size={14} />
                Reset
              </button>
            )}

            {userPreferences.distance && (
              <span className="px-4 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-xl text-sm font-medium">
                Within {userPreferences.distance}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="px-6 lg:px-8 py-3 text-sm text-gray-600">
        Showing <span className="font-semibold text-gray-900">{filteredRestaurants.length}</span> recommended restaurants
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Restaurant List */}
        <div className="w-1/2 overflow-y-auto p-6 space-y-4 bg-white border-r border-gray-100 custom-scrollbar">
          {restaurants?.data?.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-xl font-bold text-gray-900 mb-2">No restaurants found</p>
              <p className="text-gray-500">Try adjusting your preferences</p>
            </div>
          ) : (
            <div className="space-y-4">
              {restaurants?.data?.map((item) => (
                <article
                  key={item._id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200 transition-all duration-300 overflow-hidden group"
                >
                  <div className="flex">
                    {/* Image */}
                    <div className="w-44 h-44 p-3 flex-shrink-0">
                      <img
                        src={item.logo}
                        alt={item.restaurant_name}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-5 flex flex-col">
                      <h2 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                        {item.restaurant_name}
                      </h2>

                      {/* Rating */}
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={`text-sm ${
                              i < Math.floor(item.rating)
                                ? "text-amber-500"
                                : "text-gray-300"
                            }`}
                          >
                            ★
                          </span>
                        ))}
                        <span className="text-sm font-semibold text-gray-700 ml-1">
                          {item.rating}
                        </span>
                      </div>

                      <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Cuisine Tags */}
                      <div className="flex flex-wrap gap-2 mt-3">
                        {(Array.isArray(item.cuisine)
                          ? item.cuisine
                          : JSON.parse(item.cuisine || "[]")
                        )
                          .slice(0, 3)
                          .map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 bg-orange-50 border border-orange-200 rounded-lg text-xs text-orange-700 font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                      </div>

                      {/* CTA Button */}
                      <button
                        onClick={() => navigate(`/restaurant/?id=${item._id}`)}
                        className="mt-auto self-start bg-orange-600 text-white px-5 py-2.5 rounded-xl hover:bg-orange-700 transition-all duration-200 font-medium text-sm shadow-lg shadow-orange-200/50 hover:shadow-orange-300/50 hover:scale-[1.02] active:scale-[0.98]"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Right: Map */}
        <div className="w-1/2 h-full p-4">
          <div className="w-full h-full bg-gray-100 rounded-2xl overflow-hidden shadow-inner">
            <GoogleMapComponent restaurants={restaurants.data} />
          </div>
        </div>
      </div>

      {showPreferencesModal && (
        <Modal onClose={() => setShowPreferencesModal(false)} title="Update Preferences">
          <GetPreferences onClose={() => setShowPreferencesModal(false)} />
        </Modal>
      )}
    </div>
  );
}
