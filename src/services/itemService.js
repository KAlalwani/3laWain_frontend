import api from "./api";

const itemsUrl = (eventId, activityId) =>
  `/events/${eventId}/activities/${activityId}/items`;

export async function createItem(eventId, activityId, itemData) {
  const response = await api.post(itemsUrl(eventId, activityId), itemData);
  return response.data;
}

export async function getAllItems(eventId, activityId) {
  const response = await api.get(itemsUrl(eventId, activityId));
  return response.data;
}

export async function getItemById(eventId, activityId, itemId) {
  const response = await api.get(
    `${itemsUrl(eventId, activityId)}/${itemId}`,
  );
  return response.data.item;
}

export async function updateItem(eventId, activityId, itemId, itemData) {
  const response = await api.put(
    `${itemsUrl(eventId, activityId)}/${itemId}`,
    itemData,
  );
  return response.data;
}

export async function deleteItem(eventId, activityId, itemId) {
  const response = await api.delete(
    `${itemsUrl(eventId, activityId)}/${itemId}`,
  );
  return response.data;
}
