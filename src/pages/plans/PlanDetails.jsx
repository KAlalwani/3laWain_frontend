import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { getPlanById } from "../../services/planService";
import { useAuth } from "../../context/AuthContext";
import { deletePlan } from "../../services/planService";

function PlanDetails() {
  const [plans, setPlans] = useState(null);
  const { eventId, planId } = useParams();
  const { user } = useAuth();
    const navigate = useNavigate();

  async function fetchPlan() {
    const response = await getPlanById(eventId, planId);
    setPlans(response.plan);
  }

  async function handleDelete() {
    await deletePlan(eventId, planId);
    navigate(`/events/${eventId}`);
}

  useEffect(() => {
    fetchPlan();
  }, [eventId, planId]);

  if (!plans) {
    return <p>Loading...</p>;
  }

const isOwner = user && user._id === plans.owner;

return (
    <div>
      <h1>PlanDetails</h1>
      <p>Average Rating: {plans.averageStars}</p>
      <p>Total Ratings: {plans.starsCount}</p>

      <h2>Activities</h2>
      {plans.activities.map((oneActivity, index) => (
        <div key={oneActivity._id}>
          <h3>{oneActivity.name}</h3>
          <p>{plans.descriptions?.[index] || "No description provided."}</p>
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
    </div>
  );
}

export default PlanDetails;
