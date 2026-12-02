import { useEffect, useState } from "react";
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
  isPopular: "",
};

function splitList(value) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function ItemForm() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { eventId, activityId, itemId } = useParams();
  const navigate = useNavigate();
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
          price: item.price || "",
          isPopular: item.isPopular || "",
        });
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      }
    }

    loadItem();
  }, [eventId, itemId, isEditing]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const itemData = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: form.price.trim(),
      isPopular: form.isPopular.trim(),
    };

    try {
      const item = isEditing
        ? await updateItem(eventId, activityId, itemId, itemData)
        : await createItem(eventId, activityId, itemData);
      navigate(`/events/${eventId}/activities/${item._id}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>{isEditing ? "Edit Item" : "Create Item"}</h1>
      <form onSubmit={handleSubmit}>
        <label>
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <br />
        <label>description:&emsp;</label>
        <input
          type="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          required
        />
        <br />
        <label>Price:&emsp;</label>

        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          required
        />
        <br />
        <label>Is Popular:&emsp;</label>

        <input
          type="checkbox"
          name="isPopular"
          checked={form.isPopular}
          onChange={handleChange}
        />
      </form>
      {error ? <p className="error">{error}</p> : null}
    </div>
  );
}

export default ItemForm;