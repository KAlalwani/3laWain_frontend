import { Link } from "react-router";
import ActivityTimeline from "./ActivityTimeline";

function PlanCard({ plan }) {
  return (
    <article className="mb-3 rounded-lg border border-slate-200 bg-white p-4">
      <p>Average Rating: {plan.averageStars ?? 0}</p>
      <p>Total Ratings: {plan.starsCount ?? 0}</p>
      <h3 className="mt-2">Activities</h3>
      <ActivityTimeline
        activities={plan.activities || []}
        descriptions={plan.descriptions || []}
      />
      {plan.oneEvent ? (
        <Link to={`/events/${plan.oneEvent._id}/plans/${plan._id}`} className="text-teal-700 hover:underline">
          View Details
        </Link>
      ) : (
        <p>Event no longer available.</p>
      )}
    </article>
  );
}

export default PlanCard;
