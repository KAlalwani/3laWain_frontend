import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { useAuth } from "../context/useAuth";
import PlanList from "../components/PlanList";
import { getSavedEvents } from "../services/eventService";
import { getMyComments } from "../services/commentService";
import { getMyPlans, getSavedPlans } from "../services/planService";

const dataLoaders = [
  ["Saved events", getSavedEvents],
  ["Saved plans", getSavedPlans],
  ["Your plans", () => getMyPlans()],
  ["Comments", getMyComments],
];

function ProfilePage() {
  const { user } = useAuth();
  const location = useLocation();
  const [profileData, setProfileData] = useState({
    savedEvents: [],
    savedPlans: [],
    plans: [],
    comments: [],
  });
  const [errors, setErrors] = useState({});
  const [loadedLocationKey, setLoadedLocationKey] = useState(null);
  const loading = loadedLocationKey !== location.key;

  useEffect(() => {
    let isCurrent = true;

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
      const nextErrors = {};
      const keys = ["savedEvents", "savedPlans", "plans", "comments"];

      results.forEach((result, index) => {
        if (result.status === "fulfilled") {
          nextData[keys[index]] = result.value;
        } else {
          nextErrors[dataLoaders[index][0]] =
            result.reason.response?.data?.message || result.reason.message;
        }
      });

      if (isCurrent) {
        setProfileData(nextData);
        setErrors(nextErrors);
        setLoadedLocationKey(location.key);
      }
    }

    loadProfileData();

    return () => {
      isCurrent = false;
    };
  }, [location.key]);

  const visibleErrors = loading
    ? []
    : Object.entries(errors).map(
        ([label, message]) => `${label}: ${message}`,
      );

  return (
    <main>
      <h1>Profile</h1>
      <dl className="flex gap-10">
        <div>
          <dt className="font-medium">Username</dt>
          <dd>{user.username}</dd>
        </div>
        <div>
          <dt className="font-medium">Role</dt>
          <dd>{user.role}</dd>
        </div>
      </dl>

      {loading ? <p>Loading profile activity...</p> : null}
      {visibleErrors.length ? (
        <ul className="error" role="alert">
          {visibleErrors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      ) : null}

      <section>
        <h2>Saved events</h2>
        {loading ? (
          <p>Loading saved events...</p>
        ) : errors["Saved events"] ? null : profileData.savedEvents.length ? (
          <ul>
            {profileData.savedEvents.map((event) => (
              <li key={event._id} className="mb-3 rounded-lg border border-slate-200 bg-white p-4">
                <Link to={`/events/${event._id}`} className="text-teal-700 hover:underline">{event.title}</Link>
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
          loading={loading}
          hasError={Boolean(errors["Saved plans"])}
        />
      </section>

      <section>
        <h2>Your plans</h2>
        <PlanList
          plans={profileData.plans}
          emptyMessage="You have no plans."
          loading={loading}
          hasError={Boolean(errors["Your plans"])}
        />
      </section>

      <section>
        <h2>Comments made</h2>
        {loading ? (
          <p>Loading comments...</p>
        ) : errors.Comments ? null : profileData.comments.length ? (
          <ul>
            {profileData.comments.map((comment) => {
              const activityId = comment.activity?._id;
              const eventId = comment.event?._id;
              const commentUrl =
                activityId && eventId
                  ? `/events/${eventId}/activities/${activityId}#comment-${comment._id}`
                  : null;

              return (
                <li key={comment._id} className="mb-3 rounded-lg border border-slate-200 bg-white p-4">
                  <p>
                    {commentUrl ? (
                      <Link to={commentUrl} className="text-teal-700 hover:underline">
                        {comment.description || "View your comment"}
                      </Link>
                    ) : (
                      comment.description
                    )}
                  </p>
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
              );
            })}
          </ul>
        ) : (
          <p>You have not made any comments.</p>
        )}
      </section>
    </main>
  );
}

export default ProfilePage;
