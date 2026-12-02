import { useEffect, useState } from "react";
import { getAllPlans } from "../services/planService";
import PlanCard from "./PlanCard";

function PlanList({ eventId }) {
  const [plans, setPlans] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let isCurrent = true;

    getAllPlans(eventId)
      .then((response) => {
        if (isCurrent) {
          setPlans(response);
          setError("");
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
  }, [eventId]);

  return (
    <div>
      {error ? <p className="error">{error}</p> : null}
      {plans.map((onePlan) => (
        <PlanCard key={onePlan._id} plan={onePlan} />
      ))}
    </div>
  );
}

export default PlanList;
