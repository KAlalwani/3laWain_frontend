import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ActivityCard from "../../components/ActivityCard";
import { useAuth } from "../../context/useAuth";
import { getAllActivities } from "../../services/activityService";

function ActivityList({ activities: providedActivities, eventId: eventIdProp }) {
  const [loadedActivities, setLoadedActivities] = useState([]);
  const [error, setError] = useState("");
  const { eventId: routeEventId } = useParams();
  const eventId = eventIdProp ?? routeEventId;
  const { user } = useAuth();
  const activities = providedActivities ?? loadedActivities;

  useEffect(() => {
    if (providedActivities !== undefined) return;

    async function loadActivities() {
      try {
        setLoadedActivities(await getAllActivities(eventId));
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      }
    }

    loadActivities();
  }, [eventId, providedActivities]);

  return (
    <section>
      
      {user?.role === "admin" ? (
        <div className="my-3 flex flex-wrap items-center justify-between">
          <h2>Activities</h2>
          <Link to={`/admin/events/${eventId}/activities/new`} className="inline-block rounded-lg border border-teal-700 bg-white px-4 py-2 text-teal-700 hover:bg-teal-50">
            Create Activity
          </Link>
        </div>
      ) : <h2>Activities</h2>}
      {error ? <p className="error">{error}</p> : null}
      {!error && activities.length === 0 ? <p>No activities found.</p> : null}
      <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {activities.map((activity) => (
          <li key={activity._id}>
            <Link to={`/events/${eventId}/activities/${activity._id}`}>
              <ActivityCard activity={activity} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ActivityList;
