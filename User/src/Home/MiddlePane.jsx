import Event from "./Event/Event";

function MiddlePane({ allEvents, filteredEvents, activeFilter, currentUser }) {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {activeFilter === "all"
            ? "All Events"
            : `${activeFilter.toUpperCase()} Events`}
        </h2>
        <p className="text-gray-600">
          {filteredEvents.length} event{filteredEvents.length !== 1 ? "s" : ""}{" "}
          found
        </p>
      </div>

      <div className="space-y-6 pb-8">
        {filteredEvents.map((e) => (
          <Event key={e.id} event={e} currentUser={currentUser} />
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-lg mb-2">No events found</div>
          <p className="text-gray-500">Try selecting a different category</p>
        </div>
      )}
    </div>
  );
}

export default MiddlePane;
