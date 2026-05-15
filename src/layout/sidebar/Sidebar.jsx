import { useState } from "react";
import {
  Home,
  Inbox,
  Menu,
  LogOut,
  ChevronLeft,
  ChevronRight,
  MenuIcon,
  TagIcon,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const items = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "Restaurant", url: "/restaurant-list", icon: Inbox },
  { title: "Menu", url: "/menu-manager", icon: MenuIcon },
  { title: "Metadata", url: "/metadata", icon: TagIcon },
  { title: "Logout", url: "/auth", icon: LogOut },
];

export default function AppLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (title) => {
    setOpenMenu(openMenu === title ? null : title);
  };

  return (
    <div className="flex min-h-screen overflow-hidden bg-gray-50/50">
      {/* Sidebar */}
      <aside
        className={`${
          isCollapsed ? "w-20" : "w-72"
        } transition-all duration-300 ease-out bg-white border-r border-gray-100 flex flex-col sticky top-0 h-screen shadow-sm`}
      >
        {/* Header */}
        <div className="p-5 border-b border-gray-100">
          <div className="flex items-center justify-between">
            {!isCollapsed && (
              <h4 className="text-xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
                  RESTRONET
                </span>
              </h4>
            )}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-all duration-200 group border border-gray-100 hover:border-gray-200 hover:shadow-sm"
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {isCollapsed ? (
                <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-orange-600 transition-colors" />
              ) : (
                <ChevronLeft className="w-5 h-5 text-gray-500 group-hover:text-orange-600 transition-colors" />
              )}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto custom-scrollbar">
          <div className="space-y-1.5">
            {items.map((item) => {
              const Icon = item.icon;

              // If menu has sub-items
              if (item.children) {
                return (
                  <div key={item.title}>
                    <button
                      onClick={() => toggleMenu(item.title)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group 
                        ${
                          openMenu === item.title
                            ? "bg-orange-50 text-orange-600"
                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                        }`}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      {!isCollapsed && (
                        <span className="font-medium flex-1 text-left text-sm">
                          {item.title}
                        </span>
                      )}
                      {!isCollapsed && (
                        <ChevronLeft
                          className={`w-4 h-4 transition-transform duration-200 
                          ${openMenu === item.title ? "-rotate-90" : "rotate-0"}`}
                        />
                      )}
                    </button>

                    {/* Sub Menu */}
                    {!isCollapsed && (
                      <div
                        className={`overflow-hidden transition-all duration-300 ease-out ${
                          openMenu === item.title ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="ml-10 mt-1.5 space-y-1">
                          {item.children.map((sub) => (
                            <NavLink
                              key={sub.title}
                              to={sub.url}
                              className={({ isActive }) =>
                                `block px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                                  isActive
                                    ? "bg-orange-600 text-white shadow-md shadow-orange-200"
                                    : "text-gray-500 hover:bg-orange-50 hover:text-orange-600"
                                }`
                              }
                            >
                              {sub.title}
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              // Normal single menu
              return (
                <NavLink
                  key={item.title}
                  to={item.url}
                  end
                  className={({ isActive }) =>
                    `w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative ${
                      isActive
                        ? "bg-orange-600 text-white shadow-lg shadow-orange-200/50"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-orange-600 rounded-r-full -ml-4" />
                      )}
                      <Icon
                        className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${
                          isActive ? "" : "group-hover:scale-110"
                        }`}
                      />
                      {!isCollapsed && (
                        <span className="font-medium text-sm">{item.title}</span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* Footer */}
        {!isCollapsed && (
          <div className="p-4 border-t border-gray-100">
            <div className="px-4 py-3 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl border border-orange-100">
              <p className="text-xs font-medium text-orange-800">Need help?</p>
              <p className="text-xs text-orange-600 mt-0.5">Contact support</p>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center gap-3 p-4 bg-white border-b border-gray-100 shadow-sm">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2.5 rounded-xl hover:bg-gray-100 transition-all duration-200 border border-gray-100"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
          <span className="font-bold text-lg bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
            RESTRONET
          </span>
        </div>
      </main>
    </div>
  );
}
