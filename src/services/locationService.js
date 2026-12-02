import api from './api';

export async function createLocation(eventId, locationData) {
  try {
    const response = await api.post(`/events/${eventId}/locations`, locationData);
    return response.data;
  } catch (error) {
    console.error('Error creating location:', error);
    throw error;
  }
}

export async function getAllLocations(eventId) {
  try {
    const response = await api.get(`/events/${eventId}/locations`);
    return response.data;
  } catch (error) {
    console.error('Error fetching locations:', error);
    throw error;
  }
}

export async function getAvailableLocations(eventId) {
  try {
    const response = await api.get(`/events/${eventId}/locations/available`);
    return response.data;
  } catch (error) {
    console.error('Error fetching available locations:', error);
    throw error;
  }
}

export async function addExistingLocation(eventId, locationId) {
  try {
    const response = await api.post(
      `/events/${eventId}/locations/attach/${locationId}`,
    );
    return response.data;
  } catch (error) {
    console.error(`Error adding location with ID ${locationId}:`, error);
    throw error;
  }
}

export async function getLocationById(eventId, locationId) {
  try {
    const response = await api.get(`/events/${eventId}/locations/${locationId}`);
    return response.data.location;
  } catch (error) {
    console.error(`Error fetching location with ID ${locationId}:`, error);
    throw error;
  }
}

export async function updateLocation(eventId, locationId, locationData) {
  try {
    const response = await api.put(`/events/${eventId}/locations/${locationId}`, locationData);
    return response.data;
  } catch (error) {
    console.error(`Error updating location with ID ${locationId}:`, error);
    throw error;
  }
}

export async function deleteLocation(eventId, locationId) {
  try {
    const response = await api.delete(`/events/${eventId}/locations/${locationId}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting location with ID ${locationId}:`, error);
    throw error;
  }
}

