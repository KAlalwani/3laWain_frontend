import { useEffect, useState } from "react";
import { getAllEvents } from "../services/eventService";
import EventCard from "../components/EventCard";

function Homepage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEvents() {
      try {
        const allEvents = await getAllEvents();
        setEvents(allEvents);
      } catch (err) {
        console.log(err);
        setError("Could not load the events");
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <main>
      <h1>Events</h1>

      {events.length === 0 ? <p>No events yet.</p> : null}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
    </main>
  );
}

export default Homepage;
