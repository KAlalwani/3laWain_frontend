import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import CommentSection from "../../components/CommentSection";
import MenuList from "../../components/MenuList";
import { useAuth } from "../../context/useAuth";
import { getMediaUrl } from "../../services/mediaService";
import { deleteActivity, getActivityById } from "../../services/activityService";
import { deleteItem } from "../../services/itemService";
import ItemForm from "../admin/ItemForm";

function ActivityDetails() {
  const { activityId, eventId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activity, setActivity] = useState(null);
  const [error, setError] = useState("");
  const [showItemForm, setShowItemForm] = useState(false);
  const [editingItemId, setEditingItemId] = useState(null);
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    async function loadActivity() {
      try {
        setActivity(await getActivityById(eventId, activityId));
        setError("");
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      }
    }

    loadActivity();
  }, [eventId, activityId, refreshCount]);

  async function handleDeleteActivity() {
    if (!window.confirm("Delete this activity?")) return;
    try {
      await deleteActivity(eventId, activityId);
      navigate(`/events/${eventId}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  async function handleDeleteItem(itemId) {
    if (!window.confirm("Delete this item?")) return;
    try {
      await deleteItem(eventId, activityId, itemId);
      setRefreshCount((count) => count + 1);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  function handleItemSaved() {
    setShowItemForm(false);
    setEditingItemId(null);
    setRefreshCount((count) => count + 1);
  }

  return (
    <main>
      {activity.photo?.length ? (
            <div className="my-6 flex gap-3 overflow-x-auto">
              {activity.photo.map((photo, index) => (
                <img
                  key={`${photo}-${index}`}
                  src={getMediaUrl(photo)}
                  alt={`${activity.name} photo ${index + 1}`}
                  className="h-72 rounded-xl object-cover"
                />
              ))}
            </div>
          ) : (
            <p>No photos</p>
          )}
      <h1>Activity Details</h1>
      {error ? <p className="error">{error}</p> : null}
      {activity ? (
        <>
          <p>Name: {activity.name}</p>
          <p>
            Time: {activity.startTime} - {activity.endTime}
          </p>
          <p>
            Date:{" "}
            {activity.startDate
              ? new Date(activity.startDate).toLocaleDateString()
              : null}
            {activity.startDate && activity.endDate ? " - " : null}
            {activity.endDate
              ? new Date(activity.endDate).toLocaleDateString()
              : null}
          </p>
          <p>Location: {activity.location}</p>
          <h2>Menu</h2>
          <MenuList
            menuItems={activity.menu}
            isAdmin={user?.role === "admin"}
            onEdit={(itemId) => {
              setEditingItemId(itemId);
              setShowItemForm(true);
            }}
            onDelete={handleDeleteItem}
          />

          {user?.role === "admin" ? (
            <section>
              <h2>Items</h2>
              <button
                type="button"
                onClick={() => {
                  setEditingItemId(null);
                  setShowItemForm(true);
                }}
              >
                Create Item
              </button>
              {showItemForm ? (
                <ItemForm
                  key={editingItemId ?? "new"}
                  itemId={editingItemId}
                  onSaved={handleItemSaved}
                  onCancel={() => {
                    setShowItemForm(false);
                    setEditingItemId(null);
                  }}
                />
              ) : null}
            </section>
          ) : null}

          
          {user?.role === "admin" ? (
            <>
              <Link
                to={`/admin/events/${eventId}/activities/${activity._id}/edit`}
                className="inline-block rounded-lg border border-teal-700 bg-white px-4 py-2 text-teal-700 hover:bg-teal-50"
              >
                Edit Activity
              </Link>
              <button
                type="button"
                onClick={handleDeleteActivity}
                className="ml-3 border-red-600 bg-white text-red-600 hover:bg-red-50"
              >
                Delete Activity
              </button>
            </>
          ) : null}
        </>
      ) : null}
      <CommentSection comments={activity?.comments || []} />
    </main>
  );
}

export default ActivityDetails;
