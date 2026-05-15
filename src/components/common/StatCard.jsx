const StatCard = ({ icon: Icon, title, value, subtitle, color, onClick }) => {
  // Map color classes for different states
  const getColorClasses = (colorClass) => {
    const colorMap = {
      'border-orange-500': { bg: 'bg-orange-50', text: 'text-orange-600', ring: 'ring-orange-100' },
      'border-red-500': { bg: 'bg-red-50', text: 'text-red-600', ring: 'ring-red-100' },
      'border-green-500': { bg: 'bg-emerald-50', text: 'text-emerald-600', ring: 'ring-emerald-100' },
      'border-blue-500': { bg: 'bg-blue-50', text: 'text-blue-600', ring: 'ring-blue-100' },
      'border-purple-500': { bg: 'bg-purple-50', text: 'text-purple-600', ring: 'ring-purple-100' },
      'border-yellow-500': { bg: 'bg-amber-50', text: 'text-amber-600', ring: 'ring-amber-100' },
      'border-indigo-500': { bg: 'bg-indigo-50', text: 'text-indigo-600', ring: 'ring-indigo-100' },
    };
    return colorMap[colorClass] || { bg: 'bg-gray-50', text: 'text-gray-600', ring: 'ring-gray-100' };
  };

  const colors = getColorClasses(color);

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl shadow-sm p-6 border border-gray-100 transition-all duration-300 ${
        onClick ? 'cursor-pointer hover:shadow-lg hover:-translate-y-1 hover:border-gray-200' : ''
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-500 text-sm font-medium tracking-wide">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2 tracking-tight">{value}</p>
          {subtitle && (
            <p className="text-gray-400 text-xs mt-2 flex items-center gap-1">
              {subtitle}
            </p>
          )}
        </div>
        <div className={`${colors.bg} ${colors.ring} ring-4 p-4 rounded-2xl`}>
          <Icon className={`w-7 h-7 ${colors.text}`} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
