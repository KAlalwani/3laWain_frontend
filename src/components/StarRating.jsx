import { useState } from "react";

function StarRating({ value = 0, onRate }) {
  const [busy, setBusy] = useState(false);

  async function handleRate(stars) {
    setBusy(true);
    try {
      await onRate(stars);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      {[1, 2, 3, 4, 5].map((stars) => (
        <button
          key={stars}
          type="button"
          onClick={() => handleRate(stars)}
          disabled={busy}
          aria-label={`Rate ${stars} stars`}
        >
          {stars <= value ? "⭐" : "☆"}
        </button>
      ))}
    </div>
  );
}

export default StarRating;
