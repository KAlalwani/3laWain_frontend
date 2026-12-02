import api from "./api";

const commentsUrl = (eventId, activityId) =>
  `/events/${eventId}/activities/${activityId}/comments`;

export async function getMyComments() {
  const response = await api.get("/events/my-comments");
  return response.data;
}

export async function createComment(eventId, activityId, commentBody) {
  const response = await api.post(
    commentsUrl(eventId, activityId),
    commentBody,
  );
  return response.data;
}

export async function getAllComments(eventId, activityId) {
  const response = await api.get(commentsUrl(eventId, activityId));
  return response.data;
}

export async function getCommentById(eventId, activityId, commentId) {
  const response = await api.get(
    `${commentsUrl(eventId, activityId)}/${commentId}`,
  );
  return response.data;
}

export async function updateComment(
  eventId,
  activityId,
  commentId,
  commentData,
) {
  const response = await api.put(
    `${commentsUrl(eventId, activityId)}/${commentId}`,
    commentData,
  );
  return response.data;
}

export async function deleteComment(eventId, activityId, commentId) {
  const response = await api.delete(
    `${commentsUrl(eventId, activityId)}/${commentId}`,
  );
  return response.data;
}
