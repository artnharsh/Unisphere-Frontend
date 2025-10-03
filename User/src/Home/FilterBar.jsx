// Simplified FilterBar with elegant branding and filter functionality

function FilterBar({ activeFilter, onFilterChange }) {
  const filters = [
    { name: "All", category: "all" },
    { name: "ACM", category: "acm" },
    { name: "Owasp", category: "owasp" },
    { name: "MSLC", category: "mslc" },
    { name: "GDGC", category: "gdgc" },
    { name: "Recommended", category: "recommended" },
  ];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side - Brand Name */}
          <div className="flex items-center">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-700 bg-clip-text text-transparent tracking-tight">
              UniSphere
            </h1>
          </div>

          {/* Center - Curved Filter Pills */}
          <div className="hidden lg:flex items-center">
            <div className="bg-gray-50 rounded-full p-2 shadow-inner border border-gray-200">
              <div className="flex items-center space-x-1">
                {filters.map((filter) => (
                  <button
                    key={filter.name}
                    onClick={() => onFilterChange(filter.category)}
                    className={`
                      px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ease-in-out
                      ${
                        activeFilter === filter.category
                          ? "bg-white text-indigo-700 shadow-md transform scale-105 border border-indigo-200"
                          : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
                      }
                    `}
                  >
                    {filter.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right side - Search Bar */}
          <div className="flex items-center">
            <div className="relative hidden md:block">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg
                  className="h-4 w-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search events..."
                className="pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-56 text-sm bg-gray-50 hover:bg-white transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Mobile Filter Menu */}
        <div className="lg:hidden pb-4">
          <div className="flex overflow-x-auto space-x-2 scrollbar-hide">
            {filters.map((filter) => (
              <button
                key={filter.name}
                onClick={() => onFilterChange(filter.category)}
                className={`
                  flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                  ${
                    activeFilter === filter.category
                      ? "bg-indigo-600 text-white shadow-md"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }
                `}
              >
                {filter.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilterBar;
