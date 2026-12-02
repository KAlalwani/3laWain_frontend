import { useState, useEffect } from "react";
import { Link, useLocation, useParams, Link, useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import SaveButton from "../../components/SaveButton";
import StarRating from "../../components/StarRating";
import {
  getPlanById,
  getMyPlanRating,
  getSavedPlans,
  ratePlan,
  savePlan,
  unsavePlan,
  updatePlanRating,
} from "../../services/planService";
import { useAuth } from "../../context/AuthContext";
import { deletePlan } from "../../services/planService";

function PlanDetails() {
  const [plan, setPlan] = useState(null);
  const [isSaved, setIsSaved] = useState(false);
  const [myStars, setMyStars] = useState(0);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const { eventId, planId } = useParams();
    const navigate = useNavigate();

  async function fetchPlan() {
    const response = await getPlanById(eventId, planId);
    setPlans(response.plan);
  }

  async function handleDelete() {
    await deletePlan(eventId, planId);
    navigate(`/events/${eventId}`);
}
  const { user } = useAuth();
  const location = useLocation();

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
    if (!user) {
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
          savedPlansResult.reason.response?.data?.message ||
            "Could not load saved plans",
        );
      }

      if (ratingResult.status === "fulfilled") {
        setMyStars(ratingResult.value);
      } else {
        errors.push(
          ratingResult.reason.response?.data?.message ||
            "Could not load your plan rating",
        );
      }

      setActionError(errors.join(". "));
    }

    loadUserPlanStatus();
  }, [eventId, planId, user, location.key]);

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
      try {
        await ratePlan(eventId, planId, stars);
      } catch (err) {
        if (err.response?.status === 409) {
          await updatePlanRating(eventId, planId, stars);
        } else {
          throw err;
        }
      }
      setMyStars(stars);
      setActionError("");
      const response = await getPlanById(eventId, planId);
      setPlan(response.plan);
    } catch (err) {
      setActionError(err.response?.data?.message || "Could not rate plan");
    }
  }

  if (error) {
    return <p className="error">{error}</p>;
  }
  if (!plan) {
    return <p>Loading...</p>;
  }

const isOwner = user && user._id === plans.owner;

return (
    <main>
      <h1>Plan Details</h1>
      {plan.oneEvent ? (
        <p>
          Event: <Link to={`/events/${eventId}`}>{plan.oneEvent.title}</Link>
        </p>
      ) : null}
      <p>Average Rating: {plan.averageStars}</p>
      <p>Total Ratings: {plan.starsCount}</p>

      {user ? (
        <>
          <SaveButton
            isSaved={isSaved}
            onSave={handleSave}
            onUnsave={handleUnsave}
          />
          <StarRating value={myStars} onRate={handleRate} />
          {actionError ? <p className="error">{actionError}</p> : null}
        </>
      ) : (
        <p>
          <Link to="/sign-in">Sign in</Link> to save or rate this plan.
        </p>
      )}

      <h2>Activities</h2>
      {plan.activities.map((oneActivity, index) => (
        <div key={oneActivity._id}>
          <h3>{oneActivity.name}</h3>
          <p>{plan.descriptions?.[index] || "No description provided."}</p>
          <p>Location: {oneActivity.location}</p>
        </div>
      ))}
      {isOwner && (
    <div>
        <Link to={`/events/${eventId}/plans/${planId}/edit`}>
            Edit Plan
        </Link>

        <button onClick={handleDelete}>
            Delete Plan
        </button>
    </div>
)}
</main>

  );
}

export default PlanDetails;
