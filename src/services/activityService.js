import api from './api';

export async function createActivity(eventId, activityData) {
  try {
    const response = await api.post(`/events/${eventId}/activities`, activityData);
    return response.data;
  } catch (error) {
    console.error('Error creating activity:', error);
    throw error;
  }
}

export async function getAllActivities(eventId) {
  try {
    const response = await api.get(`/events/${eventId}/activities`);
    return response.data;
  } catch (error) {
    console.error('Error fetching activities:', error);
    throw error;
  }
}

export async function getActivityById(eventId, activityId) {
  try {
    const response = await api.get(`/events/${eventId}/activities/${activityId}`);
    return response.data.Activity;
  } catch (error) {
    console.error(`Error fetching activity with ID ${activityId}:`, error);
    throw error;
  }
}

export async function updateActivity(eventId, activityId, activityData) {
  try {
    const response = await api.put(
      `/events/${eventId}/activities/${activityId}`,
      activityData,
    );
    return response.data;
  } catch (error) {
    console.error(`Error updating activity with ID ${activityId}:`, error);
    throw error;
  }
}

export async function deleteActivity(eventId, activityId) {
  try {
    const response = await api.delete(`/events/${eventId}/activities/${activityId}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting activity with ID ${activityId}:`, error);
    throw error;
  }
}

