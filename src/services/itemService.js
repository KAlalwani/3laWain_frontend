import api from './api';

const itemsPath = (eventId, activityId) =>
  `/events/${eventId}/activities/${activityId}/items`;

export async function createItem(eventId, activityId, itemData) {
  try {
    const response = await api.post(itemsPath(eventId, activityId), itemData);
    return response.data;
  } catch (error) {
    console.error('Error creating item:', error);
    throw error;
  }
}

export async function getAllItems(eventId, activityId) {
  try {
    const response = await api.get(itemsPath(eventId, activityId));
    return response.data;
  } catch (error) {
    console.error('Error fetching items:', error);
    throw error;
  }
}

export async function getItemById(eventId, activityId, itemId) {
  try {
    const response = await api.get(
      `${itemsPath(eventId, activityId)}/${itemId}`,
    );
    return response.data.item;
  } catch (error) {
    console.error(`Error fetching item with ID ${itemId}:`, error);
    throw error;
  }
}

export async function updateItem(eventId, activityId, itemId, itemData) {
  try {
    const response = await api.put(
      `${itemsPath(eventId, activityId)}/${itemId}`,
      itemData,
    );
    return response.data;
  } catch (error) {
    console.error(`Error updating item with ID ${itemId}:`, error);
    throw error;
  }
}

export async function deleteItem(eventId, activityId, itemId) {
  try {
    const response = await api.delete(
      `${itemsPath(eventId, activityId)}/${itemId}`,
    );
    return response.data;
  } catch (error) {
    console.error(`Error deleting item with ID ${itemId}:`, error);
    throw error;
  }
}

