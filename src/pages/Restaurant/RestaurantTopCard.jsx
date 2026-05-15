const RestaurantTopCard = ({
  heading,
  total,
  menu = false,
}) => {
  return (
    <div
      className="bg-white rounded-2xl shadow-sm px-5 py-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100 hover:border-gray-200 group"
    >
      <p
        className={`${
          menu
            ? "font-semibold text-orange-600 text-lg group-hover:text-orange-700 transition-colors"
            : "font-medium text-gray-500 text-sm"
        }`}
      >
        {heading}
      </p>
      {total !== undefined && (
        <p className="text-2xl font-bold text-gray-900 mt-2 tracking-tight">
          {total}
        </p>
      )}
    </div>
  );
};

export default RestaurantTopCard;
