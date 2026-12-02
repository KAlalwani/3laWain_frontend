import api from './api';

export async function getMyComments() {
  const response = await api.get("/events/my-comments");
  return response.data;
}

export async function createComment(eventId, activityId, commentBody) {
  const response = await api.post(
    `/events/${eventId}/activities/${activityId}/comments`,
    commentBody
  );

  return response.data;
}

export async function getAllComments(eventId, activityId) {
  try {
    const response = await api.get(`/events/${eventId}/activities/${activityId}/comments`);
    return response.data;
  } catch (error) {
    console.error('Error fetching comments:', error);
    throw error;
  }
}

export async function getCommentById(eventId, activityId, commentId) {
  try {
    const response = await api.get(`/events/${eventId}/activities/${activityId}/comments/${commentId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching comment with ID ${commentId}:`, error);
    throw error;
  }
}

export async function updateComment(eventId, activityId, commentId, commentData) {
  try {
    const response = await api.put(`/events/${eventId}/activities/${activityId}/comments/${commentId}`, commentData);
    return response.data;
  } catch (error) {
    console.error(`Error updating comment with ID ${commentId}:`, error);
    throw error;
  }
}

export async function deleteComment(eventId, activityId, commentId) {
  try {
    const response = await api.delete(`/events/${eventId}/activities/${activityId}/comments/${commentId}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting comment with ID ${commentId}:`, error);
    throw error;
  }
}

