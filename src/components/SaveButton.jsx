import { useState } from "react";

function SaveButton({ isSaved, onSave, onUnsave }) {
  const [busy, setBusy] = useState(false);

  async function handleClick() {
    setBusy(true);
    try {
      if (isSaved) {
        await onUnsave();
      } else {
        await onSave();
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <button type="button" className="mt-2" onClick={handleClick} disabled={busy}>
      {isSaved ? "Unsave" : "Save"}
    </button>
  );
}

export default SaveButton;
