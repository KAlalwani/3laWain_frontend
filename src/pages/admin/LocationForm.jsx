import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import {
  addExistingLocation,
  createLocation,
  getAvailableLocations,
  getLocationById,
  updateLocation,
} from "../../services/locationService";

const initialForm = {
  name: "",
  gps: "",
  instructions: "",
};

function LocationForm({ locationId: locationIdProp, onSaved, onCancel }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [availableLocations, setAvailableLocations] = useState([]);
  const [selectedLocationId, setSelectedLocationId] = useState("");
  const navigate = useNavigate();
  const { eventId, locationId: routeLocationId } = useParams();
  const locationId = locationIdProp ?? routeLocationId;
  const isEditing = Boolean(locationId);

  useEffect(() => {
    if (!isEditing) {
      async function loadAvailableLocations() {
        try {
          setAvailableLocations(await getAvailableLocations(eventId));
        } catch (err) {
          setError(err.response?.data?.message || err.message);
        }
      }

      loadAvailableLocations();
      return;
    }

    async function loadLocation() {
      try {
        const location = await getLocationById(eventId, locationId);
        setForm({
          name: location.name || "",
          gps: location.gps || "",
          instructions: Array.isArray(location.instructions)
            ? location.instructions.join("\n")
            : location.instructions || "",
        });
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      }
    }

    loadLocation();
  }, [eventId, locationId, isEditing]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const locationData = {
      name: form.name.trim(),
      gps: form.gps.trim(),
      instructions: form.instructions
        .split("\n")
        .map((instruction) => instruction.trim())
        .filter(Boolean),
    };

    try {
      let location;
      if (isEditing) {
        location = await updateLocation(eventId, locationId, locationData);
      } else if (selectedLocationId) {
        location = await addExistingLocation(eventId, selectedLocationId);
      } else {
        location = await createLocation(eventId, locationData);
      }

      if (onSaved) {
        onSaved(location);
      } else {
        navigate(`/events/${eventId}`);
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleCancel() {
    if (onCancel) {
      onCancel();
    } else {
      navigate(`/events/${eventId}`);
    }
  }

  return (
    <div>
      <h1 className="mt-4 text-xl">{isEditing ? "Edit Location" : "Create Location"}</h1>
      <form onSubmit={handleSubmit}>
        {!isEditing ? (
          <label>
            Add an existing location or create a new one:
            <select
              value={selectedLocationId}
              onChange={(event) => setSelectedLocationId(event.target.value)}
            >
              <option value="">Create a new location</option>
              {availableLocations.map((location) => (
                <option key={location._id} value={location._id}>
                  {location.name || "Unnamed location"} — {location.gps}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        {!selectedLocationId ? (
          <>
            <label>
              Name:
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>
            <br />
            <label>
              GPS:
              <input
                name="gps"
                value={form.gps}
                onChange={handleChange}
                required
              />
            </label>
            <br />
            <label>
              Instructions:
              <textarea
                name="instructions"
                value={form.instructions}
                onChange={handleChange}
                rows={4}
                placeholder="Enter each instruction on a new line"
              />
            </label>
          </>
        ) : null}
        <br />
        <button type="submit" disabled={loading}>
          {isEditing
            ? "Update Location"
            : selectedLocationId
              ? "Add Existing Location"
              : "Create Location"}
        </button>
        <button type="button" onClick={handleCancel} disabled={loading}>
          Cancel
        </button>
      </form>
      {error ? <p className="error">{error}</p> : null}
    </div>
  );
}

export default LocationForm;
