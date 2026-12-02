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
  const [photoFiles, setPhotoFiles] = useState([]);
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
          menu:
            activity.menu?.map((item) => item._id || item).join(", ") || "",
          category: activity.category?.join(", ") || "",
          photo: activity.photo?.join(", ") || "",
        });
        setPhotoFiles([]);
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

  function handlePhotoFilesChange(event) {
    setPhotoFiles(Array.from(event.target.files || []));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!splitList(form.photo).length && photoFiles.length === 0) {
      setError("Add a photo URL or upload at least one image.");
      return;
    }

    setLoading(true);

    const activityData = {
      name: form.name.trim(),
      startTime: form.startTime,
      endTime: form.endTime,
      startDate: form.startDate,
      endDate: form.endDate,
      location: form.location.trim(),
      menu: splitList(form.menu),
      category: splitList(form.category),
      photo: splitList(form.photo),
    };

    try {
      const activity = isEditing
        ? await updateActivity(eventId, activityId, activityData, photoFiles)
        : await createActivity(eventId, activityData, photoFiles);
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
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <br />
        <label>Date:&emsp;</label>
        <input
          type="date"
          name="startDate"
          value={form.startDate}
          onChange={handleChange}
          required
        />
        <span>&emsp;to&emsp;</span>
        <input
          type="date"
          name="endDate"
          value={form.endDate}
          onChange={handleChange}
          required
        />
        <br />
        <label>Time:&emsp;</label>

        <input
          type="time"
          name="startTime"
          value={form.startTime}
          onChange={handleChange}
          required
        />
        <span>&emsp;to&emsp;</span>

        <input
          type="time"
          name="endTime"
          value={form.endTime}
          onChange={handleChange}
          required
        />
        <br />

        <label>
          Location: &emsp;
        </label>
        <input
            name="location"
            value={form.location}
            onChange={handleChange}
            required
          />
          <br />

        <label>
          Menu item IDs &emsp;
        </label>
          <input name="menu" value={form.menu} onChange={handleChange} required />
<br />
        <label>
          Categories: &emsp;

          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          />
        </label>
        <br />
        <label>
          Photo URLs: &emsp;
          <input name="photo" value={form.photo} onChange={handleChange} />
        </label>
        <br />
        <label>
          Upload images:
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            multiple
            onChange={handlePhotoFilesChange}
          />
        </label>
        {photoFiles.length ? (
          <p>Selected: {photoFiles.map((file) => file.name).join(", ")}</p>
        ) : null}
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : isEditing ? "Save changes" : "Create activity"}
        </button>
        <button
          type="button"
          onClick={() => navigate(`/events/${eventId}`)}
          disabled={loading}
        >
          Cancel
        </button>
      </form>
      {error ? <p className="error">{error}</p> : null}
    </div>
  );
}

export default ActivityForm;
