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
    <main>
      <h1>Activities</h1>
      {user?.role === "admin" ? (
        <Link to={`/admin/events/${eventId}/activities/new`} className="text-blue-500 hover:text-blue-700">
          Create Activity
        </Link>
      ) : null}
      {error ? <p className="error">{error}</p> : null}
      {!error && activities.length === 0 ? <p>No activities found.</p> : null}
      <ul>
        {activities.map((activity) => (
          <li key={activity._id}>
            <Link to={`/events/${eventId}/activities/${activity._id}`}>
              <ActivityCard activity={activity} />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default ActivityList;
