import api from "./api";
import { withPhotoUploads } from "./mediaService";

const activitiesUrl = (eventId) => `/events/${eventId}/activities`;

export async function createActivity(eventId, activityData, photoFiles = []) {
  const response = await api.post(
    activitiesUrl(eventId),
    withPhotoUploads(activityData, photoFiles),
  );
  return response.data;
}

export async function getAllActivities(eventId) {
  const response = await api.get(activitiesUrl(eventId));
  return response.data;
}

export async function getActivityById(eventId, activityId) {
  const response = await api.get(
    `${activitiesUrl(eventId)}/${activityId}`,
  );
  return response.data.Activity;
}

export async function updateActivity(
  eventId,
  activityId,
  activityData,
  photoFiles = [],
) {
  const response = await api.put(
    `${activitiesUrl(eventId)}/${activityId}`,
    withPhotoUploads(activityData, photoFiles),
  );
  return response.data;
}

export async function deleteActivity(eventId, activityId) {
  const response = await api.delete(
    `${activitiesUrl(eventId)}/${activityId}`,
  );
  return response.data;
}
