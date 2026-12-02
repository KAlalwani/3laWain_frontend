import { useParams, Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { getActivityById, deleteActivity } from "../../services/activityService";
import ActivityCard from "../../components/ActivityCard";

function ActivityDetails() {
  const [activity, setActivity] = useState(null)
  const [error, setError] = useState(null)
  const { activityId, eventId } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    async function loadActivity() {
      try {
        setActivity(await getActivityById(eventId, activityId));
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      }
    }

    loadActivity();
  }, [eventId, activityId]);

  async function handleDeleteActivity() {
    try {
      await deleteActivity(eventId, activityId);
      navigate(`/events/${eventId}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  return (
    <div>
      <h1>Activity Details</h1>
      {activity ? <>
        <p>Name: {activity.name}</p>
        <p>Start Time: {activity.startTime}</p>
        <p>End Time: {activity.endTime}</p>
        <p>Start Date: {activity.startDate ? new Date(activity.startDate).toLocaleDateString() : null}</p>
        <p>End Date: {activity.endDate ? new Date(activity.endDate).toLocaleDateString() : null}</p>
        <p>Location: {activity.location}</p>
        <p>Menu: <br />
          {activity.menu && activity.menu.length > 0 ? activity.menu.map((item) => item.name+": "+ item.price+"BD").join(", ") : "No menu items"}</p>
        <p>Photo: {activity.photo && activity.photo.length > 0 ? activity.photo.join(", ") : "No photos"}</p>
        {user.role === 'admin' ? <>
          <Link to={`/admin/events/${eventId}/activities/${activity._id}/edit`}>Edit Activity</Link>
          <button onClick={handleDeleteActivity}>Delete Activity</button>
        </> : null}
      <p className="error">{error}</p>
      </> : null}
    </div>
  )
}

export default ActivityDetails