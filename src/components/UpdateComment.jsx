
import { useState } from "react";
import { useParams } from "react-router";
import { updateComment } from "../services/commentService";

function UpdateComment({ comment, onUpdated }) {
  const [updatedComment, setUpdatedComment] = useState({
    description: comment.description,
    stars: comment.stars,
  });

  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState(null);

  const { eventId, activityId } = useParams();

  async function handleUpdate() {
    try {
      await updateComment(eventId, activityId, comment._id, {
        description: updatedComment.description,
        stars: Number(updatedComment.stars),
      });

      setIsEditing(false);
      setError(null);
      onUpdated();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {isEditing ? (
        <>
          <input
            type="text"
            className="w-auto flex-1"
            value={updatedComment.description}
            onChange={(e) =>
              setUpdatedComment({
                ...updatedComment,
                description: e.target.value,
              })
            }
          />

          <input
            type="number"
            className="w-24"
            min="0"
            max="5"
            value={updatedComment.stars}
            onChange={(e) =>
              setUpdatedComment({
                ...updatedComment,
                stars: e.target.value,
              })
            }
          />

          <button onClick={handleUpdate}>Save</button>
          <button type="button" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setIsEditing(true)}>
          Edit
        </button>
      )}

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default UpdateComment;
