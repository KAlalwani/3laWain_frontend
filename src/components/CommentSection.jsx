
import { useState, useEffect } from "react";
import { useLocation, useParams } from "react-router";
import {
    createComment,
    deleteComment,
    getAllComments,
} from "../services/commentService";
import { useAuth } from "../context/useAuth";
import UpdateComment from "./UpdateComment";
function CommentSection() {
    const [newComment, setNewComment] = useState({
        description: "",
        stars: 0,
    });

    const [comments, setComments] = useState([]);
    const [error, setError] = useState(null);

    const { activityId, eventId } = useParams();
    const { hash } = useLocation();
    const { user } = useAuth();

    async function loadComments() {
        try {
            const fetchedComments = await getAllComments(eventId, activityId);
            setComments(fetchedComments);
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        }
    }

    useEffect(() => {
        let isCurrent = true;

        getAllComments(eventId, activityId)
            .then((fetchedComments) => {
                if (isCurrent) {
                    setComments(fetchedComments);
                }
            })
            .catch((err) => {
                if (isCurrent) {
                    setError(err.response?.data?.message || err.message);
                }
            });

        return () => {
            isCurrent = false;
        };
    }, [activityId, eventId]);

    useEffect(() => {
        if (!hash) return;

        const commentElement = document.getElementById(
            decodeURIComponent(hash.slice(1)),
        );
        commentElement?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, [comments, hash]);

    async function handleCreateComment() {
        try {
            if (!newComment.description.trim()) {
                setError("Comment cannot be empty.");
                return;
            }

            await createComment(eventId, activityId, {
                description: newComment.description,
                stars: Number(newComment.stars),
            });

            setNewComment({ description: "", stars: 0 });
            setError(null);

            await loadComments();
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        }
    }

    async function handleDeleteComment(commentId) {
        if (!window.confirm("Delete this comment?")) return;
        try {
            await deleteComment(eventId, activityId, commentId);
            await loadComments();
        } catch (err) {
            setError(err.response?.data?.message || err.message);
        }
    }

    return (
        <div className="comment-section">
            <div>
                <input
                    type="text"
                    placeholder="Add a comment..."
                    name="description"
                    value={newComment.description}
                    onChange={(e) =>
                        setNewComment({
                            ...newComment,
                            description: e.target.value,
                        })
                    }
                />

                <input
                    type="number"
                    placeholder="Stars (0-5)"
                    name="stars"
                    min="0"
                    max="5"
                    value={newComment.stars}
                    onChange={(e) =>
                        setNewComment({
                            ...newComment,
                            stars: e.target.value,
                        })
                    }
                />

                <button onClick={handleCreateComment}>
                    Submit
                </button>
            </div>

            {error && <p className="error">{error}</p>}

            <h3>Comments</h3>

            {comments.length === 0 ? (
                <p>No comments yet.</p>
            ) : (
                <ul>
                    {comments.map((comment) => {
                        const ownerId = comment.owner?._id ?? comment.owner;
                        const isOwner =
                            user && String(ownerId) === String(user._id);

                        return (
                        <li key={comment._id} id={`comment-${comment._id}`}>
                            <p>{comment.description}</p>
                            <p>Stars: {comment.stars}</p>

                            {isOwner && (
                                <div className="flex gap-2">
                                    <UpdateComment
                                        comment={comment}
                                        onUpdated={loadComments}
                                    />
                                    <button
                                        onClick={() =>
                                            handleDeleteComment(comment._id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                        </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}

export default CommentSection;
