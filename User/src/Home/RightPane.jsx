import { Link } from "react-router-dom";

function RightPane() {
  // Sample discussions data - you can replace this with your actual data
  const discussions = [
    {
      id: 1,
      title: "Best practices for remote team collaboration",
      author: "Sarah Chen",
      avatar: "SC",
      replies: 24,
      likes: 45,
      time: "2h ago",
      category: "Tech Discussion",
    },
    {
      id: 2,
      title: "How to prepare for technical interviews in 2025?",
      author: "Alex Kumar",
      avatar: "AK",
      replies: 18,
      likes: 32,
      time: "4h ago",
      category: "Career Advice",
    },
    {
      id: 3,
      title: "AI tools that changed my development workflow",
      author: "Maya Rodriguez",
      avatar: "MR",
      replies: 15,
      likes: 28,
      time: "6h ago",
      category: "AI & ML",
    },
    {
      id: 4,
      title: "Open source project ideas for beginners",
      author: "David Park",
      avatar: "DP",
      replies: 12,
      likes: 19,
      time: "1d ago",
      category: "Open Source",
    },
    {
      id: 5,
      title: "Cybersecurity trends to watch in 2025",
      author: "Emma Thompson",
      avatar: "ET",
      replies: 9,
      likes: 15,
      time: "2d ago",
      category: "Security",
    },
  ];

  // Sort discussions by reply count (most replied first)
  const topDiscussions = [...discussions]
    .sort((a, b) => b.replies - a.replies)
    .slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Community Discussion Header */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Community Hub</h3>
          <Link
            to="/community"
            className="flex items-center text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            <span className="text-sm font-medium mr-2">View All</span>
            <svg
              className="w-4 h-4"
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

        <div className="grid grid-cols-1 gap-3 text-center">
          <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
            <div className="text-lg font-semibold text-indigo-700">1.2k</div>
            <div className="text-xs text-gray-600">Active Members</div>
          </div>
          <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
            <div className="text-lg font-semibold text-green-700">248</div>
            <div className="text-xs text-gray-600">Discussions</div>
          </div>
        </div>
      </div>

      {/* Trending Discussions */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            🔥 Trending Discussions
          </h3>
          <span className="text-xs text-gray-500">Most Replied</span>
        </div>

        <div className="space-y-4">
          {topDiscussions.map((discussion, index) => (
            <div
              key={discussion.id}
              className="group hover:bg-gray-50 p-3 rounded-lg transition-colors cursor-pointer"
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium text-xs">
                      {discussion.avatar}
                    </span>
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      #{index + 1}
                    </span>
                    <span className="text-xs text-gray-500 truncate">
                      {discussion.category}
                    </span>
                  </div>

                  <h4 className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                    {discussion.title}
                  </h4>

                  <div className="flex items-center mt-2 space-x-3 text-xs text-gray-500">
                    <span className="flex items-center">
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 3.582-8 8-8s8 3.582 8 8z"
                        />
                      </svg>
                      {discussion.replies}
                    </span>
                    <span className="flex items-center">
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                      </svg>
                      {discussion.likes}
                    </span>
                    <span>{discussion.time}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <Link
            to="/community"
            className="flex items-center justify-center w-full py-2 px-4 text-sm font-medium text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 rounded-lg transition-all"
          >
            Join the Discussion
            <svg
              className="w-4 h-4 ml-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </div>

      {/* Premium Upgrade (Blue Tick) */}
      <div className="rounded-lg shadow-md border border-indigo-100 bg-gradient-to-br from-indigo-600 via-blue-600 to-sky-500 text-white p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center mr-3">
              {/* Blue tick icon */}
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M12 2l2.09 3.79L18 7l-2 3.5L17 14l-5 2-5-2 1-3.5L6 7l3.91-1.21L12 2z"
                  opacity="0.35"
                />
                <path d="M10.5 13.5l-2-2 1.4-1.4 0.6 0.6 2.9-2.9 1.4 1.4-4.3 4.3z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold">Get Verified</h3>
              <p className="text-sm text-white/90">
                Purchase UniSphere Premium for a blue tick and extra perks.
              </p>
            </div>
          </div>
        </div>

        <ul className="mt-4 space-y-2 text-sm">
          <li className="flex items-center">
            <svg
              className="w-4 h-4 mr-2 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            Blue tick on your profile
          </li>
          <li className="flex items-center">
            <svg
              className="w-4 h-4 mr-2 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            Priority listing on event feeds
          </li>
          <li className="flex items-center">
            <svg
              className="w-4 h-4 mr-2 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            Exclusive badges and insights
          </li>
        </ul>

        <div className="mt-5">
          <Link
            to="/premium"
            className="inline-flex items-center justify-center w-full py-2.5 px-4 text-sm font-semibold bg-white text-indigo-700 rounded-lg shadow hover:bg-indigo-50 transition"
          >
            Purchase Premium
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
          <p className="text-xs text-white/80 text-center mt-2">
            Cancel anytime. Verification review applies.
          </p>
        </div>
      </div>
    </div>
  );
}

export default RightPane;
