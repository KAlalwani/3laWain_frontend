import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  createEvent,
  getEventById,
  updateEventById,
} from "../../services/eventService";
import PhotoEditor from "../../components/PhotoEditor";

const initialForm = {
  title: "",
  description: "",
  startDate: "",
  endDate: "",
  startTime: "",
  endTime: "",
  price: "",
  priceLabel: "",
  locations: "",
  activities: "",
  accommodations: "",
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
  const [photos, setPhotos] = useState([]);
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
          priceLabel: event.priceLabel || "",
          locations: getIds(event.locations),
          activities: getIds(event.activities),
          accommodations: (event.accommodations || []).join("\n"),
        });
        setPhotos(event.photo || []);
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

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (photos.length === 0) {
      setError("Upload at least one photo.");
      return;
    }

    setLoading(true);
    const photoFiles = photos.filter((photo) => typeof photo !== "string");
    const photoUrls = photos.filter((photo) => typeof photo === "string");
    const photoOrder = photos.map((photo) =>
      typeof photo === "string"
        ? { type: "existing", url: photo }
        : { type: "upload", index: photoFiles.indexOf(photo) },
    );

    const eventData = {
      title: form.title.trim(),
      description: form.description.trim(),
      startDate: form.startDate,
      endDate: form.endDate,
      startTime: form.startTime,
      endTime: form.endTime,
      price: Number(form.price),
      priceLabel: form.priceLabel.trim(),
      locations: splitLines(form.locations),
      activities: splitLines(form.activities),
      accommodations: splitLines(form.accommodations),
      photo: photoUrls,
      photoOrder,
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
            type="text"
            name="startTime"
            value={form.startTime}
            onChange={handleChange}
            placeholder="e.g. 17:00 or Varies by date"
            required
          />
        </label>
        <label>
          End time
          <input
            type="text"
            name="endTime"
            value={form.endTime}
            onChange={handleChange}
            placeholder="e.g. 23:00 or Not published"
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
          Price note (optional)
          <input
            name="priceLabel"
            value={form.priceLabel}
            onChange={handleChange}
            placeholder="e.g. Free and ticketed activities"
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
        <PhotoEditor
          photos={photos}
          setPhotos={setPhotos}
          label={form.title || "Event"}
        />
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
