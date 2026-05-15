import React, { useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Store, Globe, MapPin, Calendar, Image as ImageIcon } from 'lucide-react';
import { useGetRestaurantsQuery } from '../../state/restaurants/restuarantApiSlice';
import GoogleMapComponent from '../../components/Map';
import TopHeader from '../../layout/Topheader';

const RestaurantDashboard = () => {
  const { data: restaurantData } = useGetRestaurantsQuery();

  // Calculate statistics
  const stats = useMemo(() => {
    if (!restaurantData?.data) {
      return {
        totalRestaurants: 0,
        uniqueCuisines: 0,
        cuisineCount: {},
        priceRangeCount: {},
        validLocations: 0,
        timeline: {},
      };
    }

    const totalRestaurants = restaurantData.data.length;

    const cuisineCount = {};
    restaurantData.data.forEach(r => {
      r.cuisine.forEach(c => {
        cuisineCount[c] = (cuisineCount[c] || 0) + 1;
      });
    });

    const uniqueCuisines = Object.keys(cuisineCount).length;

    const priceRangeCount = {};
    restaurantData.data.forEach(r => {
      priceRangeCount[r.priceRange] = (priceRangeCount[r.priceRange] || 0) + 1;
    });

    const validLocations = restaurantData.data.filter(
      r => r.location?.coordinates?.[0] && r.location?.coordinates?.[1]
    ).length;

    const timeline = {};
    restaurantData.data.forEach(r => {
      const date = new Date(r.createdAt).toLocaleDateString();
      timeline[date] = (timeline[date] || 0) + 1;
    });

    return {
      totalRestaurants,
      uniqueCuisines,
      cuisineCount,
      priceRangeCount,
      validLocations,
      timeline,
    };
  }, [restaurantData]);

  // Prepare chart data
  const cuisineChartData = Object.entries(stats.cuisineCount)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const timelineData = Object.entries(stats.timeline)
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const COLORS = ['#ea580c', '#f97316', '#fb923c', '#fdba74', '#fed7aa'];

  const StatCard = ({ icon: Icon, title, value, subtitle }) => (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2 tracking-tight">{value}</p>
          {subtitle && <p className="text-gray-400 text-xs mt-1">{subtitle}</p>}
        </div>
        <div className="p-4 bg-orange-50 rounded-2xl ring-4 ring-orange-100">
          <Icon className="w-6 h-6 text-orange-600" />
        </div>
      </div>
    </div>
  );

  return (
    <>
      <TopHeader title="Dashboard" />
      <div className="min-h-screen bg-gray-50/50 p-6 lg:p-8">
        <div className="max-w-8xl mx-auto space-y-6">
          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              icon={Store}
              title="Total Restaurants"
              value={stats.totalRestaurants}
              subtitle="Active listings"
            />
            <StatCard
              icon={Globe}
              title="Unique Cuisines"
              value={stats.uniqueCuisines}
              subtitle="Types available"
            />
            <StatCard
              icon={MapPin}
              title="Valid Locations"
              value={stats.validLocations}
              subtitle="Mapped restaurants"
            />
            <StatCard
              icon={Calendar}
              title="Recent Additions"
              value={Object.keys(stats.timeline).length}
              subtitle="Registration days"
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Cuisines Pie */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Top 5 Cuisines</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={cuisineChartData.slice(0, 5)}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {cuisineChartData.slice(0, 5).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '12px',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Registration Timeline */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Registration Timeline</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={timelineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="date" angle={-45} textAnchor="end" height={80} tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '12px',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                    }}
                  />
                  <Line type="monotone" dataKey="count" stroke="#16a34a" strokeWidth={3} dot={{ fill: '#16a34a', r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Cuisine Distribution Chart */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Restaurants by Cuisine</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={cuisineChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                  }}
                />
                <Line type="monotone" dataKey="value" stroke="#ea580c" strokeWidth={3} dot={{ fill: '#ea580c', r: 5 }} activeDot={{ r: 7 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Restaurant Gallery */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Restaurant Gallery</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {restaurantData?.data?.slice(0, 5).map((restaurant) => (
                <div
                  key={restaurant._id}
                  className="group relative rounded-2xl overflow-hidden bg-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  {restaurant.images?.length > 0 ? (
                    <img
                      src={restaurant.images[0]}
                      alt={restaurant.restaurant_name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-48 flex items-center justify-center text-gray-400">
                      <ImageIcon size={40} />
                    </div>
                  )}

                  {/* Photo count badge */}
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-lg">
                    {restaurant.images?.length || 0} photos
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Restaurant name */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-white font-semibold text-sm truncate">
                      {restaurant.restaurant_name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map Section */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-orange-50 rounded-xl">
                <MapPin className="w-5 h-5 text-orange-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Restaurant Locations</h3>
            </div>
            <div className="h-96 rounded-2xl overflow-hidden border border-gray-100">
              <GoogleMapComponent restaurants={restaurantData?.data || []} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RestaurantDashboard;
