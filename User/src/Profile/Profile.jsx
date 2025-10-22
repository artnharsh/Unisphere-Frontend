import ProfileCard from "./ProfileCard";

export default function Profile() {
  // sample user and events; replace with real data or props as needed
  const user = {
    name: "John Doe",
    email: "john.doe@unisphere.edu",
    prn: "PRN2025-001",
    department: "Computer Engineering",
  };

  const events = [
    { id: 1, category: "acm", registered: true },
    { id: 2, category: "acm", registered: true },
    { id: 3, category: "owasp", registered: true },
    { id: 4, category: "mslc", registered: false },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <ProfileCard user={user} events={events} />
    </div>
  );
}
