import api from "./api";
import { withPhotoUploads } from "./mediaService";

export async function createEvent(eventBody, photoFiles = []) {
  const response = await api.post(
    "/events",
    withPhotoUploads(eventBody, photoFiles),
  );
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

export async function updateEventById(eventId, eventBody, photoFiles = []) {
  const response = await api.put(
    `/events/${eventId}`,
    withPhotoUploads(eventBody, photoFiles),
  );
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
  return response.data;
}

export async function getSavedEvents() {
  const response = await api.get("/events/saved");
  return response.data;
}
