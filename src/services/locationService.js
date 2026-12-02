import api from './api';

export async function createLocation(locationData) {
  try {
    const response = await api.post('/locations', locationData);
    return response.data;
  } catch (error) {
    console.error('Error creating location:', error);
    throw error;
  }
}

export async function getAllLocations() {
  try {
    const response = await api.get('/locations');
    return response.data;
  } catch (error) {
    console.error('Error fetching locations:', error);
    throw error;
  }
}

export async function getLocationById(locationId) {
  try {
    const response = await api.get(`/locations/${locationId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching location with ID ${locationId}:`, error);
    throw error;
  }
}

export async function updateLocation(locationId, locationData) {
  try {
    const response = await api.put(`/locations/${locationId}`, locationData);
    return response.data;
  } catch (error) {
    console.error(`Error updating location with ID ${locationId}:`, error);
    throw error;
  }
}

export async function deleteLocation(locationId) {
  try {
    const response = await api.delete(`/locations/${locationId}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting location with ID ${locationId}:`, error);
    throw error;
  }
}

