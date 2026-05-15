export default function TabsButton({ id, label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      id={`tab-${id}`}
      className={`relative flex-1 py-3 px-5 rounded-xl font-medium text-sm transition-all duration-200 ${
        isActive
          ? "bg-orange-600 text-white shadow-lg shadow-orange-200/50"
          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
      }`}
    >
      {label}
      {isActive && (
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-white/30 rounded-full" />
      )}
    </button>
  );
}
