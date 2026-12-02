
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
    <div className="update-comment">
      {isEditing ? (
        <>
          <input
            type="text"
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
        &emsp;
          <button onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </>
      ) : (
        <button onClick={() => setIsEditing(true)}>
          Edit
        </button>
      )}

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default UpdateComment;
