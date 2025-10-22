import { Link } from "react-router-dom";

function LeftPane({ allEvents, onFilterChange }) {
  // Get upcoming events (sorted by date, limited to 5)
  const upcomingEvents = allEvents
    .sort((a, b) => a.id - b.id) // Simple sorting by ID for demo
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* User Profile Section */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">JD</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">John Doe</h3>
              <p className="text-sm text-gray-500">Student Member</p>
            </div>
          </div>
          <Link
            to="/profile"
            className="text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-lg font-semibold text-gray-900">12</div>
              <div className="text-xs text-gray-500">Registered</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-gray-900">5</div>
              <div className="text-xs text-gray-500">Attended</div>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Events Section */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Upcoming Events
          </h3>
          <button
            type="button"
            onClick={() => onFilterChange && onFilterChange("all")}
            className="text-sm text-indigo-600 font-medium hover:underline"
            aria-label="View all events"
          >
            View All
          </button>
        </div>

        <div className="space-y-4">
          {upcomingEvents.map((event, index) => (
            <div
              key={event.id}
              className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex-shrink-0">
                <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2"></div>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900 truncate">
                  {event.title}
                </h4>
                <p className="text-xs text-gray-500 mt-1">
                  {event.description.length > 50
                    ? `${event.description.substring(0, 50)}...`
                    : event.description}
                </p>
                <div className="flex items-center mt-2 space-x-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {event.category.toUpperCase()}
                  </span>
                  <span className="text-xs text-gray-400">
                    {index === 0
                      ? "Today"
                      : index === 1
                      ? "Tomorrow"
                      : `${index + 1} days`}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {upcomingEvents.length === 0 && (
          <div className="text-center py-6">
            <div className="text-gray-400 text-sm">No upcoming events</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LeftPane;
