import React from "react";
import { Link } from "react-router-dom";

function Initials({ name }) {
  const initials = name
    ? name
        .split(" ")
        .map((s) => s[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "JD";

  return (
    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-600 via-indigo-600 to-sky-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
      {initials}
    </div>
  );
}

const BADGES = [
  {
    key: "bronze",
    label: "Bronze",
    range: "1-5",
    min: 1,
    max: 5,
    color: "from-amber-400 to-amber-500",
  },
  {
    key: "silver",
    label: "Silver",
    range: "6-10",
    min: 6,
    max: 10,
    color: "from-slate-400 to-slate-500",
  },
  {
    key: "gold",
    label: "Gold",
    range: "11-15",
    min: 11,
    max: 15,
    color: "from-yellow-400 to-yellow-500",
  },
  {
    key: "platinum",
    label: "Platinum",
    range: "16-25",
    min: 16,
    max: 25,
    color: "from-blue-300 to-blue-400",
  },
  {
    key: "diamond",
    label: "Diamond",
    range: "26-35",
    min: 26,
    max: 35,
    color: "from-sky-300 to-sky-400",
  },
  {
    key: "heroic",
    label: "Heroic",
    range: "36-50",
    min: 36,
    max: 50,
    color: "from-violet-300 to-violet-400",
  },
  {
    key: "grandmaster",
    label: "Grandmaster",
    range: "51+",
    min: 51,
    max: Infinity,
    color: "from-pink-300 to-pink-400",
  },
];

function BadgeCard({ badge, active }) {
  return (
    <div
      className={`min-w-[130px] p-3 rounded-lg border ${
        active ? "border-indigo-300 shadow-md" : "border-gray-100 bg-white"
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <div
            className={`w-9 h-9 rounded-full bg-gradient-to-br ${badge.color} flex items-center justify-center text-white font-bold`}
          >
            {badge.label[0]}
          </div>
        </div>
        {active && (
          <div className="text-xs text-indigo-600 font-semibold">Current</div>
        )}
      </div>
      <div className="mt-3">
        <div className="text-sm font-semibold">{badge.label}</div>
        <div className="text-xs text-gray-400">{badge.range} events</div>
      </div>
    </div>
  );
}

export default function ProfileCard({ user = {}, events = [] }) {
  // events: array of { id, category, registered?, attended? }
  const registeredEvents = events.filter((e) => e.registered);
  const attendedEvents = events.filter(
    (e) => e.attended || e.attended === true
  );
  const totalRegistered = registeredEvents.length;
  const totalAttended = attendedEvents.length;

  const byCategory = registeredEvents.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + 1;
    return acc;
  }, {});

  const currentBadge =
    BADGES.find((b) => totalRegistered >= b.min && totalRegistered <= b.max) ||
    BADGES[0];

  // progress to next badge
  const nextBadge = BADGES.find((b) => b.min > totalRegistered);
  const nextThreshold = nextBadge ? nextBadge.min : totalRegistered || 1;
  const progressPercent = nextBadge
    ? Math.min(100, Math.round((totalRegistered / nextThreshold) * 100))
    : 100;

  // Clubs: active clubs from events
  const clubOrder = ["acm", "owasp", "mslc", "gdgc", "ieee"];
  const activeSet = new Set(events.map((e) => e.category).filter(Boolean));
  const activeCategories = [
    ...clubOrder.filter((c) => activeSet.has(c)),
    ...[...activeSet].filter((c) => !clubOrder.includes(c)),
  ];

  const attendedByCategory = attendedEvents.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + 1;
    return acc;
  }, {});

  const clubStats = activeCategories.map((cat) => [
    cat,
    attendedByCategory[cat] || 0,
  ]);

  const categoryColors = {
    acm: "bg-blue-500",
    owasp: "bg-purple-500",
    mslc: "bg-emerald-500",
    gdgc: "bg-red-500",
    ieee: "bg-yellow-500",
  };

  return (
    <div className="relative bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
      {/* Top-right back arrow */}
      <Link
        to="/"
        aria-label="Back to dashboard"
        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:shadow hover:bg-gray-50"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </Link>
      <div className="p-6 bg-gradient-to-r from-white to-white">
        <div className="flex items-center gap-6">
          <Initials name={user.name} />

          <div className="flex-1">
            <h1 className="text-2xl font-extrabold text-indigo-700">
              {user.name || "John Doe"}
            </h1>
            <div className="mt-2 flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-indigo-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5z"></path>
                </svg>
                {user.email || "john.doe@university.edu"}
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-indigo-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 2a4 4 0 100 8 4 4 0 000-8zM2 18a8 8 0 0116 0H2z"></path>
                </svg>
                {user.department || "Computer Science"}
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-indigo-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M4 3h12v2H4V3zM3 7h14v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7z"></path>
                </svg>
                {user.prn || "PRN: 2021BTCS12345"}
              </div>

              <div className="ml-4 hidden sm:flex">
                <Link
                  to="/leaderboard"
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-indigo-100 rounded-full text-sm text-indigo-700 hover:shadow"
                  aria-label="View leaderboard"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2l2 5h5l-4 3 2 6-5-3-5 3 2-6-4-3h5z" />
                  </svg>
                  Leaderboard
                </Link>
              </div>
            </div>

            <div className="mt-4 flex gap-4">
              <div className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg p-4">
                <div className="text-sm opacity-90">Events Registered</div>
                <div className="text-3xl font-bold mt-1">{totalRegistered}</div>
              </div>

              <div className="flex-1 bg-emerald-500 text-white rounded-lg p-4">
                <div className="text-sm opacity-90">Events Attended</div>
                <div className="text-3xl font-bold mt-1">{totalAttended}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">
          Achievement Badges
        </h3>

        <div className="flex space-x-3 overflow-x-auto pb-4">
          {BADGES.map((b) => (
            <div key={b.key} className="flex-shrink-0">
              <BadgeCard
                badge={b}
                active={totalRegistered >= b.min && totalRegistered <= b.max}
              />
            </div>
          ))}
        </div>

        <div className="mt-4">
          <div className="text-xs text-gray-500 mb-2">
            Progress to next badge
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
            <div
              className="h-3 bg-gradient-to-r from-indigo-600 to-purple-600"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="text-xs text-gray-500 mt-2">
            {totalRegistered}/{nextBadge ? nextBadge.min : totalRegistered}{" "}
            events
          </div>
        </div>

        {/* Club Activity Overview */}
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Club Activity Overview
          </h3>

          <div className="flex gap-3 overflow-x-auto pb-4">
            {clubStats.length === 0 && (
              <div className="text-sm text-gray-400">No club activity yet</div>
            )}
            {clubStats.map(([cat, cnt]) => (
              <div
                key={cat}
                className="min-w-[140px] bg-white rounded-lg p-4 border border-gray-100 shadow-sm"
              >
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${
                      categoryColors[cat] || "bg-gray-300"
                    }`}
                  >
                    {cat.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="mt-3 text-sm font-medium text-gray-700">
                    {cat.toUpperCase()}
                  </div>
                  <div className="mt-2 text-2xl font-bold text-indigo-600">
                    {cnt}
                  </div>
                  <div className="text-xs text-gray-400">events attended</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 bg-white rounded-lg p-4 border border-gray-100">
            <h4 className="text-sm font-medium text-gray-700 mb-3">
              Attendance Distribution
            </h4>
            <div className="space-y-3">
              {clubStats.map(([cat, cnt]) => {
                const pct = totalAttended
                  ? Math.round((cnt / totalAttended) * 100)
                  : 0;
                return (
                  <div key={cat} className="flex items-center gap-4">
                    <div className="w-24 text-sm text-gray-700">
                      {cat.toUpperCase()}
                    </div>
                    <div className="flex-1 bg-gray-100 rounded-full h-4 relative">
                      <div
                        className={`${
                          categoryColors[cat] || "bg-gray-300"
                        } h-4 rounded-full`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="w-8 text-sm text-gray-700 text-right">
                      {cnt}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
