import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  createEvent,
  getEventById,
  updateEventById,
} from "../../services/eventService";

const initialForm = {
  title: "",
  description: "",
  startDate: "",
  endDate: "",
  startTime: "",
  endTime: "",
  price: "",
  locations: "",
  activities: "",
  accommodations: "",
  photo: "",
};

function splitLines(value) {
  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function getIds(items = []) {
  return items.map((item) => item._id || item).join("\n");
}

function EventForm() {
  const [form, setForm] = useState(initialForm);
  const [photoFiles, setPhotoFiles] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { eventId } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(eventId);

  useEffect(() => {
    if (!isEditing) {
      return;
    }

    async function loadEvent() {
      try {
        const response = await getEventById(eventId);
        const event = response.event;
        setForm({
          title: event.title || "",
          description: event.description || "",
          startDate: event.startDate?.slice(0, 10) || "",
          endDate: event.endDate?.slice(0, 10) || "",
          startTime: event.startTime || "",
          endTime: event.endTime || "",
          price: String(event.price ?? ""),
          locations: getIds(event.locations),
          activities: getIds(event.activities),
          accommodations: (event.accommodations || []).join("\n"),
          photo: (event.photo || []).join("\n"),
        });
        setPhotoFiles([]);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      }
    }

    loadEvent();
  }, [eventId, isEditing]);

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

    if (!splitLines(form.photo).length && photoFiles.length === 0) {
      setError("Add a photo URL or upload at least one image.");
      return;
    }

    setLoading(true);

    const eventData = {
      title: form.title.trim(),
      description: form.description.trim(),
      startDate: form.startDate,
      endDate: form.endDate,
      startTime: form.startTime,
      endTime: form.endTime,
      price: Number(form.price),
      locations: splitLines(form.locations),
      activities: splitLines(form.activities),
      accommodations: splitLines(form.accommodations),
      photo: splitLines(form.photo),
    };

    try {
      const savedEvent = isEditing
        ? await updateEventById(eventId, eventData, photoFiles)
        : await createEvent(eventData, photoFiles);
      navigate(`/events/${eventId || savedEvent._id}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>{isEditing ? "Edit Event" : "Create Event"}</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Title
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Description
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />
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
          Price (BHD)
          <input
            type="number"
            name="price"
            min="0"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Location IDs (one per line; optional)
          <textarea
            name="locations"
            value={form.locations}
            onChange={handleChange}
          />
        </label>
        <label>
          Activity IDs (one per line; optional)
          <textarea
            name="activities"
            value={form.activities}
            onChange={handleChange}
          />
        </label>
        <label>
          Accommodations (one per line)
          <textarea
            name="accommodations"
            value={form.accommodations}
            onChange={handleChange}
          />
        </label>
        <label>
          Photo URLs (one per line)
          <textarea
            name="photo"
            value={form.photo}
            onChange={handleChange}
          />
        </label>
        <label>
          Upload images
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
          {loading
            ? "Saving..."
            : isEditing
              ? "Save changes"
              : "Create event"}
        </button>
        <button
          type="button"
          onClick={() => navigate(isEditing ? `/events/${eventId}` : "/")}
          disabled={loading}
        >
          Cancel
        </button>
      </form>
      {error ? <p className="error">{error}</p> : null}
    </main>
  );
}

export default EventForm;
