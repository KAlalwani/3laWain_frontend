import { useCallback } from "react";
import { getMediaUrl } from "../services/mediaService";

function NewPhotoPreview({ photo, label, index }) {
  const setPreviewImage = useCallback((image) => {
    if (!image) return;
    const url = URL.createObjectURL(photo);
    image.src = url;

    return () => URL.revokeObjectURL(url);
  }, [photo]);

  return (
    <img
      ref={setPreviewImage}
      alt={`${label} photo ${index + 1}`}
      width="160"
    />
  );
}

function moveItem(setItems, index, offset) {
  setItems((current) => {
    const destination = index + offset;
    if (destination < 0 || destination >= current.length) return current;

    const reordered = [...current];
    [reordered[index], reordered[destination]] = [
      reordered[destination],
      reordered[index],
    ];
    return reordered;
  });
}

function removeItem(setItems, index) {
  setItems((current) => current.filter((_, itemIndex) => itemIndex !== index));
}

function PhotoEditor({ photos, setPhotos, label }) {
  function handleFileChange(event) {
    const selectedFiles = Array.from(event.target.files || []);
    setPhotos((current) => [...current, ...selectedFiles]);
    event.target.value = "";
  }

  return (
    <section>
      <h2>Photos</h2>
      {photos.length ? (
        <ol>
          {photos.map((photo, index) => (
            <li key={`${photo}-${index}`} className="mb-3 flex flex-wrap items-center gap-2">
              {typeof photo === "string" ? (
                <img
                  src={getMediaUrl(photo)}
                  alt={`${label} photo ${index + 1}`}
                  width="160"
                />
              ) : (
                <NewPhotoPreview
                  photo={photo}
                  label={label}
                  index={index}
                />
              )}
              <button
                type="button"
                onClick={() => moveItem(setPhotos, index, -1)}
                disabled={index === 0}
                aria-label={`Move photo ${index + 1} up`}
              >
                Move up
              </button>
              <button
                type="button"
                onClick={() => moveItem(setPhotos, index, 1)}
                disabled={index === photos.length - 1}
                aria-label={`Move photo ${index + 1} down`}
              >
                Move down
              </button>
              <button
                type="button"
                onClick={() => removeItem(setPhotos, index)}
                aria-label={`Remove photo ${index + 1}`}
              >
                Remove
              </button>
            </li>
          ))}
        </ol>
      ) : (
        <p>No photos added yet.</p>
      )}

      <label>
        Upload photos
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          multiple
          onChange={handleFileChange}
        />
      </label>
    </section>
  );
}

export default PhotoEditor;
