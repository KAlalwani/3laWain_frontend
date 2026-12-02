import { useParams, Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { getActivityById, deleteActivity } from "../../services/activityService";
import { useAuth } from "../../context/AuthContext";
import MenuList from "../../components/MenuList";
import CommentSection from "../../components/CommentSection";

function ActivityDetails() {
  const [activity, setActivity] = useState(null)
  const [error, setError] = useState(null)
  const { activityId, eventId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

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
      {error ? <p className="error">{error}</p> : null}
      {activity ? <>
        <p>Name: {activity.name}</p>
        <p>Time: {activity.startTime} - {activity.endTime}</p>
        <p>Date: {activity.startDate ? new Date(activity.startDate).toLocaleDateString() : null} - {activity.endDate ? new Date(activity.endDate).toLocaleDateString() : null}</p>
        <p>Location: {activity.location}</p>
        <p>Menu: </p>
        <MenuList menuItems={activity.menu} />

        <p>Photo: {activity.photo && activity.photo.length > 0 ? activity.photo.join(", ") : "No photos"}</p>
        {user?.role === 'admin' ? <>
          <Link to={`/admin/events/${eventId}/activities/${activity._id}/edit`} className="text-blue-500 hover:text-blue-700">
            Edit Activity
          </Link>
          <button onClick={handleDeleteActivity} className="text-red-500 hover:text-red-700">
            Delete Activity
          </button>
        </> : null}
      </> : null}
      <CommentSection comments={activity?.comments || []} />
    </div>
  )
}

export default ActivityDetails