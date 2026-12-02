import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import {
  createItem,
  getItemById,
  updateItem,
} from "../../services/itemService";

const initialForm = {
  name: "",
  description: "",
  price: "",
  isPopular: false,
};

function ItemForm({ itemId: itemIdProp, onSaved, onCancel }) {
  const [form, setForm] = useState({
    ...initialForm,
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { eventId, activityId, itemId: routeItemId } = useParams();
  const itemId = itemIdProp || routeItemId;
  const isEditing = Boolean(itemId);

  useEffect(() => {
    if (!isEditing) {
      return;
    }

    async function loadItem() {
      try {
        const item = await getItemById(eventId, activityId, itemId);
        setForm({
          name: item.name || "",
          description: item.description || "",
          price: String(item.price ?? ""),
          isPopular: item.isPopular ?? false,
        });
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      }
    }

    loadItem();
  }, [eventId, activityId, itemId, isEditing]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const itemData = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      isPopular: form.isPopular,
    };

    try {
      if (isEditing) {
        await updateItem(eventId, activityId, itemId, itemData);
      } else {
        await createItem(eventId, activityId, itemData);
      }

      if (onSaved) {
        onSaved();
      } else {
        navigate(`/events/${eventId}/activities/${activityId}`);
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
      navigate(`/events/${eventId}/activities/${activityId}`);
    }
  }

  return (
    <div>
      <h1 className="mt-4 text-xl">{isEditing ? "Edit Item" : "Create Item"}</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <br />
        <label>
          Description:
          <input
            type="text"
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </label>
        <br />
        <label>
          Price:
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
        <br />
        <label>
          Is Popular:
          <input
            type="checkbox"
            name="isPopular"
            checked={form.isPopular}
            onChange={handleChange}
          />
        </label>
        <br />
        <button type="submit" disabled={loading}>
          {isEditing ? "Update Item" : "Create Item"}
        </button>
        <button type="button" onClick={handleCancel} disabled={loading}>
          Cancel
        </button>
      </form>
      {error ? <p className="error">{error}</p> : null}
    </div>
  );
}

export default ItemForm;
