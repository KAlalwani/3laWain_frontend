import api from "./api";

const plansUrl = (eventId) => `/events/${eventId}/plans`;

export async function getAllPlans(eventId) {
  const response = await api.get(`${plansUrl(eventId)}`);
  return response.data;
}

// Backwards-compatible name used by plan list components.
export const getPlans = getAllPlans;

export async function getMyPlans(eventId) {
  const url = eventId
    ? `${plansUrl(eventId)}/mine`
    : "/events/my-plans";
  const response = await api.get(url);
  return response.data;
}

export async function getPlanById(eventId, planId) {
  const response = await api.get(`${plansUrl(eventId)}/${planId}`);
  return response.data;
}

export async function createPlan(eventId, planBody) {
  const response = await api.post(`${plansUrl(eventId)}`, planBody);
  return response.data;
}

export async function updatePlan(eventId, planId, planBody) {
  const response = await api.put(`${plansUrl(eventId)}/${planId}`, planBody);
  return response.data;
}

export async function deletePlan(eventId, planId) {
  const response = await api.delete(`${plansUrl(eventId)}/${planId}`);
  return response.data;
}

export async function savePlan(eventId, planId) {
  const response = await api.post(`${plansUrl(eventId)}/${planId}/save`);
  return response.data;
}

export async function unsavePlan(eventId, planId) {
  const response = await api.delete(`${plansUrl(eventId)}/${planId}/save`);
  return response.data;
}

export async function ratePlan(eventId, planId, starsBody) {
  const body =
    typeof starsBody === "number" ? { stars: starsBody } : starsBody;
  const response = await api.post(
    `${plansUrl(eventId)}/${planId}/stars`,
    body,
  );
  return response.data;
}

export async function updatePlanRating(eventId, planId, starsBody) {
  const body =
    typeof starsBody === "number" ? { stars: starsBody } : starsBody;
  const response = await api.put(
    `${plansUrl(eventId)}/${planId}/stars`,
    body,
  );
  return response.data;
}

export async function getMyPlanRating(eventId, planId) {
  const response = await api.get(
    `${plansUrl(eventId)}/${planId}/stars/mine`,
  );
  return response.data.stars;
}

export async function getSavedPlans() {
  const response = await api.get("/events/saved-plans");
  return response.data;
}
