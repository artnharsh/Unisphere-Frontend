import { useMemo } from "react";
import { Link } from "react-router-dom";

export default function Leaderboard() {
  // Sample leaderboard data — replace with API call when available
  const users = [
    { id: 1, name: "Alice", attended: 12 },
    { id: 2, name: "Bob", attended: 9 },
    { id: 3, name: "Charlie", attended: 7 },
    { id: 4, name: "John Doe", attended: 5 },
  ];

  const ranked = useMemo(
    () => users.slice().sort((a, b) => b.attended - a.attended),
    [users]
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Leaderboard</h1>
        <Link to="/profile" className="text-sm text-indigo-600">
          Back to profile
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-100 overflow-hidden">
        <ul className="divide-y">
          {ranked.map((u, idx) => (
            <li key={u.id} className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center font-semibold text-indigo-700">
                  {idx + 1}
                </div>
                <div>
                  <div className="font-medium text-gray-800">{u.name}</div>
                  <div className="text-sm text-gray-500">
                    {u.attended} events attended
                  </div>
                </div>
              </div>
              <div className="text-sm font-bold text-gray-800">
                {u.attended}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
