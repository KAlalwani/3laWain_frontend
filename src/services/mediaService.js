export function withPhotoUploads(data, files = []) {
  if (files.length === 0) return data;

  const formData = new FormData();
  formData.append("payload", JSON.stringify(data));
  files.forEach((file) => formData.append("photos", file));
  return formData;
}

export function getMediaUrl(photoUrl) {
  if (!photoUrl) return "";

  try {
    return new URL(photoUrl, import.meta.env.VITE_BACK_END_SERVER_URL).href;
  } catch {
    return photoUrl;
  }
}
