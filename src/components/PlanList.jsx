import { useEffect, useState } from "react";
import { getAllPlans } from "../services/planService";
import PlanCard from "./PlanCard";

function PlanList({
  eventId,
  plans: providedPlans,
  emptyMessage = "No plans found.",
  loading = false,
  hasError = false,
}) {
  const [loadedPlans, setLoadedPlans] = useState([]);
  const [error, setError] = useState("");
  const plans = providedPlans ?? loadedPlans;
  const visibleError = providedPlans === undefined ? error : "";

  useEffect(() => {
    if (providedPlans !== undefined || !eventId) return;

    let isCurrent = true;

    getAllPlans(eventId)
      .then((response) => {
        if (isCurrent) {
          setLoadedPlans(response);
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
  }, [eventId, providedPlans]);

  if (loading) {
    return <p>Loading plans...</p>;
  }

  return (
    <div>
      {visibleError ? <p className="error">{visibleError}</p> : null}
      {!visibleError && !hasError && plans.length === 0 ? (
        <p>{emptyMessage}</p>
      ) : null}
      {plans.map((onePlan) => (
        <PlanCard key={onePlan._id} plan={onePlan} />
      ))}
    </div>
  );
}

export default PlanList;
