import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ActivityCard from "../../components/ActivityCard";
import { useAuth } from "../../context/AuthContext";
import { getAllActivities } from "../../services/activityService";

function ActivityList() {
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState("");
  const { eventId } = useParams();
  const { user } = useAuth();

  useEffect(() => {
    async function loadActivities() {
      try {
        setActivities(await getAllActivities(eventId));
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      }
    }

    loadActivities();
  }, [eventId]);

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
