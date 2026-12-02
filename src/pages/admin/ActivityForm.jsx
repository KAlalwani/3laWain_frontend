import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  createActivity,
  getActivityById,
  updateActivity,
} from "../../services/activityService";

const initialForm = {
  name: "",
  startTime: "",
  endTime: "",
  startDate: "",
  endDate: "",
  location: "",
  menu: "",
  category: "",
  photo: "",
};

function splitList(value) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function ActivityForm() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { eventId, activityId } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(activityId);

  useEffect(() => {
    if (!isEditing) {
      return;
    }

    async function loadActivity() {
      try {
        const activity = await getActivityById(eventId, activityId);
        setForm({
          name: activity.name || "",
          startTime: activity.startTime || "",
          endTime: activity.endTime || "",
          startDate: activity.startDate?.slice(0, 10) || "",
          endDate: activity.endDate?.slice(0, 10) || "",
          location: activity.location || "",
          menu: activity.menu?.map((item) => item.name || item).join(", ") || "",
          category: activity.category?.join(", ") || "",
          photo: activity.photo?.join(", ") || "",
        });
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      }
    }

    loadActivity();
  }, [eventId, activityId, isEditing]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const activityData = {
      name: form.name.trim(),
      startTime: form.startTime,
      endTime: form.endTime,
      startDate: form.startDate,
      endDate: form.endDate,
      location: form.location.trim(),
      menu: form.menu?.map((item) => item.name),
      category: splitList(form.category),
      photo: splitList(form.photo),
    };

    try {
      const activity = isEditing
        ? await updateActivity(eventId, activityId, activityData)
        : await createActivity(eventId, activityData);
      navigate(`/events/${eventId}/activities/${activity._id}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>{isEditing ? "Edit Activity" : "Create Activity"}</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Start date
          <input
            type="date"
            name="startDate"
            value={form.startDate}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          End date
          <input
            type="date"
            name="endDate"
            value={form.endDate}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Start time
          <input
            type="time"
            name="startTime"
            value={form.startTime}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          End time
          <input
            type="time"
            name="endTime"
            value={form.endTime}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Location
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Menu item IDs
          <input name="menu" value={form.menu} onChange={handleChange} required />
        </label>
        <label>
          Categories:
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Photo URLs
          <input name="photo" value={form.photo} onChange={handleChange} required />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : isEditing ? "Save changes" : "Create activity"}
        </button>
      </form>
      {error ? <p className="error">{error}</p> : null}
    </div>
  );
}

export default ActivityForm;
