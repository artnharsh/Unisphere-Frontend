import { useState } from "react";
import RegistrationCard from "./RegistrationCard";

export default function EventCard({ event, currentUser }) {
  const [isRegistered, setIsRegistered] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([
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
  ]);
  const [newComment, setNewComment] = useState("");
  const [showReg, setShowReg] = useState(false);
  const [registered, setRegistered] = useState(event?.registered || false);

  const handleRegister = () => {
    setIsRegistered(true);
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: comments.length + 1,
        user: "John Doe",
        avatar: "JD",
        comment: newComment,
        time: "now",
      };
      setComments([comment, ...comments]);
      setNewComment("");
    }
  };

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
            <span>{comments.length} Comments</span>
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
          <div className="mt-6 pt-4 border-t border-gray-200">
            {/* Add Comment */}
            <div className="flex space-x-3 mb-4">
              <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-medium text-xs">JD</span>
              </div>
              <div className="flex-1">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Write a comment..."
                  className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  rows="2"
                />
                <div className="flex justify-end mt-2">
                  <button
                    onClick={handleAddComment}
                    disabled={!newComment.trim()}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all"
                  >
                    Post
                  </button>
                </div>
              </div>
            </div>

            {/* Comments List */}
            <div className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="flex space-x-3">
                  <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-medium text-xs">
                      {comment.avatar}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-900">
                          {comment.user}
                        </span>
                        <span className="text-xs text-gray-500">
                          {comment.time}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">{comment.comment}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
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
