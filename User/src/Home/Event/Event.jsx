import { useState } from "react";
import RegistrationCard from "./RegistrationCard";
import Comment from "./Comment";

export default function Event({ event, currentUser }) {
  const [isRegistered, setIsRegistered] = useState(false);
  const [showComments, setShowComments] = useState(false);
  // initial comments can be derived from event data if present
  const initialComments = event?.comments || [
    {
      id: 1,
      user: "Sarah Wilson",
      avatar: "SW",
      comment: "Great event! Looking forward to attending.",
      time: "2h ago",
    },
    {
      id: 2,
      user: "Mike Chen",
      avatar: "MC",
      comment: "Will this be recorded for those who can't attend?",
      time: "4h ago",
    },
  ];
  const [showReg, setShowReg] = useState(false);
  const [registered, setRegistered] = useState(event?.registered || false);

  const handleRegister = () => {
    setIsRegistered(true);
  };

  // comment addition is handled inside Comment component

  const handleRegisterClick = () => setShowReg(true);

  const handleConfirmRegister = async (payload) => {
    // TODO: call your API here with `payload`
    // await api.registerForEvent(payload);
    setRegistered(true); // "freeze" the register button
  };

  return (
    <div className="bg-white rounded-xl border shadow-sm">
      {/* Event Image */}
      <div className="relative">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 right-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/90 text-gray-800 backdrop-blur">
            {event.category.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Event Content */}
      <div className="p-6">
        {/* Event Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">
                {event.organizer.avatar}
              </span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {event.title}
              </h3>
              <p className="text-sm text-gray-500">
                {event.organizer.name} • {event.date}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">{event.time}</p>
            <p className="text-sm text-gray-500">{event.location}</p>
          </div>
        </div>

        {/* Event Description */}
        <div className="mb-6">
          <p className="text-gray-700 leading-relaxed">{event.description}</p>
          <div className="flex items-center mt-3 space-x-4 text-sm text-gray-500">
            <span className="flex items-center">
              <svg
                className="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              {event.location}
            </span>
            <span className="flex items-center">
              <svg
                className="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                />
              </svg>
              {event.attendees} attending
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-4 pb-4 pt-2 flex gap-2">
          <button
            onClick={handleRegisterClick}
            disabled={registered}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              registered
                ? "bg-green-100 text-green-700 cursor-default"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
          >
            {registered ? "✓ Registered" : "Register"}
          </button>

          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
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
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 3.582-8 8-8s8 3.582 8 8z"
              />
            </svg>
            <span>{initialComments.length} Comments</span>
          </button>

          <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all">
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
                d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
              />
            </svg>
          </button>
        </div>

        {/* Comments Section */}
        {showComments && (
          <Comment
            initialComments={initialComments}
            currentUser={currentUser}
            onCommentsChange={(count) => {
              /* This callback could be used to update any parent state or analytics */
            }}
          />
        )}
      </div>

      <RegistrationCard
        open={showReg}
        event={event}
        user={currentUser}
        onClose={() => setShowReg(false)}
        onRegister={async (payload) => {
          await handleConfirmRegister(payload);
          setShowReg(false);
        }}
      />
    </div>
  );
}
