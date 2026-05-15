import { User, Menu, Utensils } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="bg-white/80 backdrop-blur-lg border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-200/50">
              <Utensils className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">RestroNet</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <a 
              href="#" 
              className="px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl font-medium text-sm transition-all duration-200"
            >
              Home
            </a>
            <a 
              href="#" 
              className="px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl font-medium text-sm transition-all duration-200"
            >
              Restaurants
            </a>
          </nav>

          {/* Right section */}
          <div className="flex items-center gap-3">
            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2.5 hover:bg-gray-100 rounded-xl transition-all duration-200 border border-gray-100"
              aria-label="Menu"
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
            
            {/* User button */}
            <button 
              className="p-2.5 bg-orange-50 hover:bg-orange-100 rounded-xl transition-all duration-200 border border-orange-100 hover:border-orange-200 group"
              aria-label="User menu"
            >
              <User className="w-5 h-5 text-orange-600 group-hover:text-orange-700 transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
