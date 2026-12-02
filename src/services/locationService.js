import api from "./api";

const locationsUrl = (eventId) => `/events/${eventId}/locations`;

export async function createLocation(eventId, locationData) {
  const response = await api.post(locationsUrl(eventId), locationData);
  return response.data;
}

export async function getAvailableLocations(eventId) {
  const response = await api.get(`${locationsUrl(eventId)}/available`);
  return response.data;
}

export async function addExistingLocation(eventId, locationId) {
  const response = await api.post(
    `${locationsUrl(eventId)}/attach/${locationId}`,
  );
  return response.data;
}

export async function getAllLocations(eventId) {
  const response = await api.get(locationsUrl(eventId));
  return response.data;
}

export async function getLocationById(eventId, locationId) {
  const response = await api.get(
    `${locationsUrl(eventId)}/${locationId}`,
  );
  return response.data.location;
}

export async function updateLocation(eventId, locationId, locationData) {
  const response = await api.put(
    `${locationsUrl(eventId)}/${locationId}`,
    locationData,
  );
  return response.data;
}

export async function deleteLocation(eventId, locationId) {
  const response = await api.delete(
    `${locationsUrl(eventId)}/${locationId}`,
  );
  return response.data;
}
