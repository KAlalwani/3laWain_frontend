import api from './api';

export async function createComment(commentData) {
  try {
    const response = await api.post('/comments', commentData);
    return response.data;
  } catch (error) {
    console.error('Error creating comment:', error);
    throw error;
  }
}

export async function getAllComments() {
  try {
    const response = await api.get('/comments');
    return response.data;
  } catch (error) {
    console.error('Error fetching comments:', error);
    throw error;
  }
}

export async function getCommentById(commentId) {
  try {
    const response = await api.get(`/comments/${commentId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching comment with ID ${commentId}:`, error);
    throw error;
  }
}

export async function updateComment(commentId, commentData) {
  try {
    const response = await api.put(`/comments/${commentId}`, commentData);
    return response.data;
  } catch (error) {
    console.error(`Error updating comment with ID ${commentId}:`, error);
    throw error;
  }
}

export async function deleteComment(commentId) {
  try {
    const response = await api.delete(`/comments/${commentId}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting comment with ID ${commentId}:`, error);
    throw error;
  }
}

