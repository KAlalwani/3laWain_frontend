import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";
import { getSavedEvents } from "../services/eventService";
import { getMyComments } from "../services/commentService";
import { getMyPlans, getSavedPlans } from "../services/planService";

const dataLoaders = [
  ["Saved events", getSavedEvents],
  ["Saved plans", getSavedPlans],
  ["Your plans", () => getMyPlans()],
  ["Comments", getMyComments],
];

function PlanList({ plans, emptyMessage }) {
  if (plans.length === 0) {
    return <p>{emptyMessage}</p>;
  }

  return (
    <ul>
      {plans.map((plan) => {
        const eventId = plan.oneEvent?._id || plan.oneEvent;
        const planLink = eventId
          ? `/events/${eventId}/plans/${plan._id}`
          : null;

        return (
          <li key={plan._id}>
            {planLink ? (
              <Link to={planLink}>
                {plan.oneEvent?.title || "View plan"}
              </Link>
            ) : (
              "Plan"
            )}
            <p>
              ⭐ {plan.averageStars ?? 0} ({plan.starsCount ?? 0} ratings)
            </p>
            {plan.createdAt
              ? ` — created ${new Date(plan.createdAt).toLocaleDateString()}`
              : ""}
          </li>
        );
      })}
    </ul>
  );
}

function ProfilePage() {
  const { user } = useAuth();
  const location = useLocation();
  const [profileData, setProfileData] = useState({
    savedEvents: [],
    savedPlans: [],
    plans: [],
    comments: [],
  });
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfileData() {
      const results = await Promise.allSettled(
        dataLoaders.map(([, load]) => load()),
      );
      const nextData = {
        savedEvents: [],
        savedPlans: [],
        plans: [],
        comments: [],
      };
      const nextErrors = [];
      const keys = ["savedEvents", "savedPlans", "plans", "comments"];

      results.forEach((result, index) => {
        if (result.status === "fulfilled") {
          nextData[keys[index]] = result.value;
        } else {
          nextErrors.push(
            `${dataLoaders[index][0]}: ${
              result.reason.response?.data?.message || result.reason.message
            }`,
          );
        }
      });

      setProfileData(nextData);
      setErrors(nextErrors);
      setLoading(false);
    }

    loadProfileData();
  }, [location.key]);

  return (
    <main>
      <h1>Profile</h1>
      <dl>
        <div>
          <dt>Username</dt>
          <dd>{user.username}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>{user.role}</dd>
        </div>
      </dl>

      {loading ? <p>Loading profile activity...</p> : null}
      {errors.length ? (
        <ul className="error" role="alert">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      ) : null}

      <section>
        <h2>Saved events</h2>
        {profileData.savedEvents.length ? (
          <ul>
            {profileData.savedEvents.map((event) => (
              <li key={event._id}>
                <Link to={`/events/${event._id}`}>{event.title}</Link>
                <p>
                  ⭐ {event.averageStars ?? 0} (
                  {event.starsCount ?? 0} ratings)
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p>No saved events.</p>
        )}
      </section>

      <section>
        <h2>Saved plans</h2>
        <PlanList
          plans={profileData.savedPlans}
          emptyMessage="No saved plans."
        />
      </section>

      <section>
        <h2>Your plans</h2>
        <PlanList plans={profileData.plans} emptyMessage="You have no plans." />
      </section>

      <section>
        <h2>Comments made</h2>
        {profileData.comments.length ? (
          <ul>
            {profileData.comments.map((comment) => (
              <li key={comment._id}>
                <p>{comment.description}</p>
                <p>Rating: {comment.stars}/5</p>
                {comment.activity ? (
                  <p>Activity: {comment.activity.name}</p>
                ) : (
                  <p>Activity no longer available.</p>
                )}
                {comment.createdAt ? (
                  <time dateTime={comment.createdAt}>
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </time>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <p>You have not made any comments.</p>
        )}
      </section>
    </main>
  );
}

export default ProfilePage;
