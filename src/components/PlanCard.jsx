import { Link } from "react-router";

function PlanCard({ plan }) {
  return (
    <article className="mb-3 rounded-lg border border-slate-200 bg-white p-4">
      <p>Average Rating: {plan.averageStars ?? 0}</p>
      <p>Total Ratings: {plan.starsCount ?? 0}</p>
      <h3 className="mt-2">Activities</h3>
      {plan.activities.map((activity, index) => (
        <div key={activity._id}>
          <p>{activity.name}</p>
          <p>{plan.descriptions?.[index] || "No description provided."}</p>
        </div>
      ))}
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
