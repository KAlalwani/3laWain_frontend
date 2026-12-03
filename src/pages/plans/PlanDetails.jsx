import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { useAuth } from "../../context/useAuth";
import SaveButton from "../../components/SaveButton";
import StarRating from "../../components/StarRating";
import ActivityTimeline from "../../components/ActivityTimeline";
import {
  deletePlan,
  getMyPlanRating,
  getPlanById,
  getSavedPlans,
  ratePlan,
  savePlan,
  unsavePlan,
  updatePlanRating,
} from "../../services/planService";

function PlanDetails() {
  const [plan, setPlan] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [myStars, setMyStars] = useState(0);
  const [hasRated, setHasRated] = useState(false);
  const [ratingLoadedFor, setRatingLoadedFor] = useState(null);
  const [ratingLoadFailedFor, setRatingLoadFailedFor] = useState(null);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const { eventId, planId } = useParams();
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const isAdmin = user?.role === "admin";
  const canInteract = Boolean(user) && !isAdmin;
  const ratingStatusKey = user
    ? `${eventId}:${planId}:${user._id}`
    : null;

  useEffect(() => {
    async function fetchPlan() {
      try {
        const response = await getPlanById(eventId, planId);
        setPlan(response.plan);
        setError("");
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      }
    }

    fetchPlan();
  }, [eventId, planId, location.key]);

  useEffect(() => {
    if (!canInteract) {
      return;
    }

    async function loadUserPlanStatus() {
      const [savedPlansResult, ratingResult] = await Promise.allSettled([
        getSavedPlans(),
        getMyPlanRating(eventId, planId),
      ]);
      const errors = [];

      if (savedPlansResult.status === "fulfilled") {
        setIsSaved(
          savedPlansResult.value.some(
            (savedPlan) => savedPlan._id === planId,
          ),
        );
      } else {
        errors.push(
          savedPlansResult.reason?.response?.data?.message ||
            savedPlansResult.reason?.message ||
            "Could not load saved plans",
        );
      }

      if (ratingResult.status === "fulfilled") {
        setMyStars(ratingResult.value.stars);
        setHasRated(ratingResult.value.hasRated);
        setRatingLoadedFor(ratingStatusKey);
      } else {
        setRatingLoadFailedFor(ratingStatusKey);
        errors.push(
          ratingResult.reason?.response?.data?.message ||
            ratingResult.reason?.message ||
            "Could not load your plan rating",
        );
      }

      setActionError(errors.join(". "));
    }

    loadUserPlanStatus();
  }, [eventId, planId, canInteract, location.key, ratingStatusKey]);

  async function handleSave() {
    try {
      await savePlan(eventId, planId);
      setIsSaved(true);
      setActionError("");
    } catch (err) {
      if (err.response?.status === 409) {
        setIsSaved(true);
        setActionError("");
        return;
      }
      setActionError(err.response?.data?.message || "Could not save plan");
    }
  }

  async function handleUnsave() {
    try {
      await unsavePlan(eventId, planId);
      setIsSaved(false);
      setActionError("");
    } catch (err) {
      if (err.response?.status === 404) {
        setIsSaved(false);
        setActionError("");
        return;
      }
      setActionError(err.response?.data?.message || "Could not unsave plan");
    }
  }

  async function handleRate(stars) {
    try {
      if (hasRated) {
        await updatePlanRating(eventId, planId, stars);
      } else {
        await ratePlan(eventId, planId, stars);
      }
      setMyStars(stars);
      setHasRated(true);
      setActionError("");
      const response = await getPlanById(eventId, planId);
      setPlan(response.plan);
    } catch (err) {
      setActionError(err.response?.data?.message || "Could not rate plan");
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete this plan?")) return;
    try {
      await deletePlan(eventId, planId);
      navigate(`/events/${eventId}`);
    } catch (err) {
      setActionError(err.response?.data?.message || "Could not delete plan");
    }
  }

  if (error) {
    return <p className="error">{error}</p>;
  }
  if (!plan) {
    return <p>Loading...</p>;
  }

  const planOwnerId = plan.owner?._id || plan.owner;
  const isOwner = user && String(planOwnerId) === String(user._id);

  return (
    <main>
      
      {canInteract ? (
        <>
        <div className=" flex flex-wrap items-center justify-between">
          <h1>Plan Details</h1>
            <SaveButton
              isSaved={isSaved}
              onSave={handleSave}
              onUnsave={handleUnsave}
            />
        </div>
          {ratingLoadedFor === ratingStatusKey ? (
            <StarRating value={myStars} onRate={handleRate} />
          ) : (
            <p>
              {ratingLoadFailedFor === ratingStatusKey
                ? "Your rating could not be loaded."
                : "Loading your rating..."}
            </p>
          )}
        </>
      ) : !user ? (
        <div>
          <h1>Plan Details</h1>
          <p>
            <Link to="/sign-in" className="text-teal-700 hover:underline">Sign in</Link> to save or rate this plan.
          </p>
        </div>
      ) : <h1>Plan Details</h1>}
      {actionError ? <p className="error">{actionError}</p> : null}
      {plan.oneEvent ? (
        <p>
          Event: <Link to={`/events/${eventId}`} className="text-teal-700 hover:underline">{plan.oneEvent.title}</Link>
        </p>
      ) : null}
      <p>Average Rating: {plan.averageStars ?? 0}</p>
      <p>Total Ratings: {plan.starsCount ?? 0}</p>

      

      <h2>Activities</h2>
      <ActivityTimeline
        activities={plan.activities || []}
        descriptions={plan.descriptions || []}
      />

      {isOwner ? (
        <div className="my-3 flex flex-wrap items-center gap-3">
          <Link to={`/events/${eventId}/plans/${planId}/edit`} className="inline-block rounded-lg border border-teal-700 bg-white px-4 py-2 text-teal-700 hover:bg-teal-50">Edit Plan</Link>
          <button type="button" className="border-red-600 bg-white text-red-600 hover:bg-red-50" onClick={handleDelete}>
            Delete Plan
          </button>
        </div>
      ) : null}
    </main>
  );
}

export default PlanDetails;
