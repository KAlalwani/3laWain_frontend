import api from './api';

export async function createActivity(activityData) {
  try {
    const response = await api.post('/activities', activityData);
    return response.data;
  } catch (error) {
    console.error('Error creating activity:', error);
    throw error;
  }
}

export async function getAllActivities() {
  try {
    const response = await api.get('/activities');
    return response.data;
  } catch (error) {
    console.error('Error fetching activities:', error);
    throw error;
  }
}

export async function getActivityById(activityId) {
  try {
    const response = await api.get(`/activities/${activityId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching activity with ID ${activityId}:`, error);
    throw error;
  }
}

export async function updateActivity(activityId, activityData) {
  try {
    const response = await api.put(`/activities/${activityId}`, activityData);
    return response.data;
  } catch (error) {
    console.error(`Error updating activity with ID ${activityId}:`, error);
    throw error;
  }
}

export async function deleteActivity(activityId) {
  try {
    const response = await api.delete(`/activities/${activityId}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting activity with ID ${activityId}:`, error);
    throw error;
  }
}

