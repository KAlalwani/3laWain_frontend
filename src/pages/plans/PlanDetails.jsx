import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { getPlanById } from "../../services/planService";

function PlanDetails() {
  const [plans, setPlans] = useState(null);
  const { eventId, planId } = useParams();

  async function fetchPlan() {
    const response = await getPlanById(eventId, planId);
    setPlans(response.plan);
  }

  useEffect(() => {
    fetchPlan();
  }, [eventId, planId]);

  if (!plans) {
    return <p>Loading...</p>;
  }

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
    </div>
  );
}

export default PlanDetails;
