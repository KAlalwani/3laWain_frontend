import api from "./api";

export async function createEvent(eventBody) {
  const response = await api.post("/events", eventBody);
  return response.data;
}

export async function getAllEvents() {
  const response = await api.get("/events");
  return response.data;
}

export async function getEventById(eventId) {
  const response = await api.get(`/events/${eventId}`);
  return response.data;
}

export async function updateEventById(eventId, eventBody) {
  const response = await api.put(`/events/${eventId}`, eventBody);
  return response.data;
}

export async function deleteEventById(eventId) {
  const response = await api.delete(`/events/${eventId}`);
  return response.data;
}

export async function saveEvent(eventId) {
  const response = await api.post(`/events/${eventId}/save`);
  return response.data;
}

export async function unsaveEvent(eventId) {
  const response = await api.delete(`/events/${eventId}/save`);
  return response.data;
}

export async function rateEvent(eventId, stars) {
  const response = await api.post(`/events/${eventId}/stars`, { stars });
  return response.data;
}

export async function updateEventRating(eventId, stars) {
  const response = await api.put(`/events/${eventId}/stars`, { stars });
  return response.data;
}

export async function getMyEventRating(eventId) {
  const response = await api.get(`/events/${eventId}/stars/mine`);
  return response.data.stars;
}

export async function getSavedEvents() {
  const response = await api.get("/events/saved");
  return response.data;
}
