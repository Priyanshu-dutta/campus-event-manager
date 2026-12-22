import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadEvents() {
      try {
        const response = await fetch("http://localhost:5001/api/events");
        if (!response.ok) {
          throw new Error("Failed to load events");
        }
        const data = await response.json();
        setEvents(data);
      } catch (err) {
        setError("Could not load events. Is the server running?");
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, []);

  return (
    <main className="page">
      <h1>Campus Events</h1>
      <p>Browse upcoming events and register for them.</p>

      {loading && <p>Loading events...</p>}
      {error && <p className="error">{error}</p>}

      <section className="event-list">
        {events.map((event) => (
          <article className="event-card" key={event.id}>
            <h2>{event.title}</h2>
            <p>Venue: {event.venue}</p>
            <p>Capacity: {event.capacity}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;