import { useState } from "react";
import FilterBar from "./FilterBar";
import LeftPane from "./LeftPane";
import RightPane from "./RightPane";
import EventCard from "./Event/EventCard";

function Home() {
  const [activeFilter, setActiveFilter] = useState("all");

  const handleFilterChange = (category) => {
    setActiveFilter(category);
  };

  // Sample events data - you can replace this with your actual data
  const allEvents = [
    {
      id: 1,
      title: "React Workshop: Building Modern Web Applications",
      category: "acm",
      description:
        "Join us for an intensive React workshop where you'll learn the fundamentals of building modern web applications. We'll cover components, state management, hooks, and best practices for creating scalable React applications.",
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      organizer: { name: "ACM Student Chapter", avatar: "AC" },
      date: "Dec 28, 2024",
      time: "2:00 PM - 6:00 PM",
      location: "Tech Hub, Room 301",
      attendees: 45,
    },
    {
      id: 2,
      title: "Cybersecurity Meetup: Web Security Best Practices",
      category: "owasp",
      description:
        "Learn about the latest web security threats and how to protect your applications. This session will cover OWASP Top 10, secure coding practices, and hands-on security testing techniques.",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      organizer: { name: "OWASP Community", avatar: "OW" },
      date: "Jan 02, 2025",
      time: "6:00 PM - 8:00 PM",
      location: "Security Lab, Building B",
      attendees: 32,
    },
    {
      id: 3,
      title: "AI & Machine Learning Conference 2025",
      category: "mslc",
      description:
        "Explore the latest advancements in artificial intelligence and machine learning. Featuring keynote speakers from industry leaders, technical sessions, and networking opportunities.",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      organizer: { name: "Microsoft Student Chapter", avatar: "MS" },
      date: "Jan 15, 2025",
      time: "9:00 AM - 5:00 PM",
      location: "Main Auditorium",
      attendees: 128,
    },
    {
      id: 4,
      title: "Design Thinking Workshop: User-Centered Design",
      category: "gdgc",
      description:
        "Learn the principles of design thinking and how to create user-centered solutions. This hands-on workshop will guide you through the entire design process from empathy to prototyping.",
      image:
        "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      organizer: { name: "Google Developer Group", avatar: "GD" },
      date: "Jan 08, 2025",
      time: "1:00 PM - 5:00 PM",
      location: "Design Studio, Floor 3",
      attendees: 28,
    },
    {
      id: 5,
      title: "Tech Industry Insights: Future of Technology",
      category: "recommended",
      description:
        "Join industry experts as they discuss emerging trends, career opportunities, and the future landscape of technology. Perfect for students and professionals looking to stay ahead.",
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      organizer: { name: "Tech Community", avatar: "TC" },
      date: "Dec 30, 2024",
      time: "7:00 PM - 9:00 PM",
      location: "Virtual Event",
      attendees: 89,
    },
    {
      id: 6,
      title: "Full-Stack Development Bootcamp",
      category: "acm",
      description:
        "Intensive 3-day bootcamp covering full-stack development with modern technologies. Learn React, Node.js, databases, and deployment strategies through hands-on projects.",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      organizer: { name: "ACM Professional Chapter", avatar: "AP" },
      date: "Jan 15-17, 2025",
      time: "9:00 AM - 6:00 PM",
      location: "Computer Lab 1 & 2",
      attendees: 24,
    },
  ];

  const filteredEvents =
    activeFilter === "all"
      ? allEvents
      : allEvents.filter((event) => event.category === activeFilter);

  const currentUser = {
    name: "John Doe",
    email: "john.doe@unisphere.edu",
    prn: "PRN2025-001",
    department: "Computer Engineering",
    year: "SY",
    division: "B",
    phone: "",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sticky FilterBar */}
      <div className="sticky top-0 z-50 bg-white">
        <FilterBar
          activeFilter={activeFilter}
          onFilterChange={handleFilterChange}
        />
      </div>
      {/* Main Layout Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 relative">
          {/* Left Pane - Sticky */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 h-fit">
              <LeftPane allEvents={allEvents} />
            </div>
          </div>

          {/* Main Content - Scrollable */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {activeFilter === "all"
                  ? "All Events"
                  : `${activeFilter.toUpperCase()} Events`}
              </h2>
              <p className="text-gray-600">
                {filteredEvents.length} event
                {filteredEvents.length !== 1 ? "s" : ""} found
              </p>
            </div>

            <div className="space-y-6 pb-8">
              {filteredEvents.map((e) => (
                <EventCard key={e.id} event={e} currentUser={currentUser} />
              ))}
            </div>

            {filteredEvents.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 text-lg mb-2">
                  No events found
                </div>
                <p className="text-gray-500">
                  Try selecting a different category
                </p>
              </div>
            )}
          </div>

          {/* Right Pane - Sticky */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 h-fit">
              <RightPane />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
