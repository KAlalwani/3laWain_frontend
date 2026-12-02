import api from "./api";

export async function signUp(formData) {
  const response = await api.post("/auth/sign-up", formData);
  return response.data;
}

export async function signIn(formData) {
  const response = await api.post("/auth/sign-in", formData);
  localStorage.setItem("token", response.data.accessToken);
  return response.data.user;
}

export async function getCurrentUser() {
  const response = await api.get("/auth/me");
  return response.data;
}

export function logout() {
  localStorage.removeItem("token");
}
