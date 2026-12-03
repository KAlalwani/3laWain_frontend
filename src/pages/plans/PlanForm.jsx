import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  createPlan,
  getPlanById,
  updatePlan,
} from "../../services/planService";
import { getAllActivities } from "../../services/activityService";

function PlanForm() {
  const [activities, setActivities] = useState([]);
  const [selectedActivityIds, setSelectedActivityIds] = useState([]);
  const [descriptions, setDescriptions] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { eventId, planId } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(planId);

  useEffect(() => {
    async function loadForm() {
      try {
        const [eventActivities, planResponse] = await Promise.all([
          getAllActivities(eventId),
          isEditing ? getPlanById(eventId, planId) : Promise.resolve(null),
        ]);
        setActivities(eventActivities);

        if (planResponse) {
          const plan = planResponse.plan;
          const selected = plan.activities.map((activity) =>
            typeof activity === "string" ? activity : activity._id,
          );
          setSelectedActivityIds(selected);
          setDescriptions(
            Object.fromEntries(
              selected.map((activityId, index) => [
                activityId,
                plan.descriptions?.[index] || "",
              ]),
            ),
          );
        }
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      }
    }

    loadForm();
  }, [eventId, planId, isEditing]);

  function handleActivityChange(activityId, isSelected) {
    setSelectedActivityIds((current) =>
      isSelected
        ? [...current, activityId]
        : current.filter((id) => id !== activityId),
    );
    if (!isSelected) {
      setDescriptions((current) => {
        const next = { ...current };
        delete next[activityId];
        return next;
      });
    }
  }

  function moveActivity(index, offset) {
    setSelectedActivityIds((current) => {
      const destination = index + offset;
      if (destination < 0 || destination >= current.length) return current;

      const reordered = [...current];
      [reordered[index], reordered[destination]] = [
        reordered[destination],
        reordered[index],
      ];
      return reordered;
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (selectedActivityIds.length === 0) {
      setError("Choose at least one activity for this plan.");
      return;
    }

    setLoading(true);

    const planData = {
      activities: selectedActivityIds,
      descriptions: selectedActivityIds.map(
        (activityId) => descriptions[activityId]?.trim() || "",
      ),
    };

    try {
      const plan = isEditing
        ? await updatePlan(eventId, planId, planData)
        : await createPlan(eventId, planData);
      navigate(`/events/${eventId}/plans/${plan._id}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>{isEditing ? "Edit Plan" : "Create Plan"}</h1>
      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Choose activities</legend>
          {activities.length === 0 ? (
            <p>No activities are available for this event yet.</p>
          ) : (
            activities.map((activity) => {
              const isSelected = selectedActivityIds.includes(activity._id);
              return (
                <div key={activity._id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={(event) =>
                        handleActivityChange(activity._id, event.target.checked)
                      }
                    />
                    {activity.name}
                  </label>
                </div>
              );
            })
          )}
        </fieldset>
        <section>
          <h2 className="mt-0">Plan order and descriptions</h2>
          {selectedActivityIds.length === 0 ? (
            <p>Select activities above to add them to your plan.</p>
          ) : (
            <ol className="ml-3 border-l-2 border-teal-200">
              {selectedActivityIds.map((activityId, index) => {
                const activity = activities.find(
                  (item) => item._id === activityId,
                );
                return (
                  <li
                    key={activityId}
                    className="relative ml-6 pb-6 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[2.05rem] top-1 h-4 w-4 rounded-full border-2 border-white bg-teal-600 ring-2 ring-teal-600"
                    />
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <h3>{activity?.name || "Activity"}</h3>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => moveActivity(index, -1)}
                          disabled={index === 0}
                          aria-label={`Move ${activity?.name || "activity"} up`}
                        >
                          Move up
                        </button>
                        <button
                          type="button"
                          onClick={() => moveActivity(index, 1)}
                          disabled={index === selectedActivityIds.length - 1}
                          aria-label={`Move ${activity?.name || "activity"} down`}
                        >
                          Move down
                        </button>
                      </div>
                    </div>
                    <label>
                      Description for {activity?.name || "activity"}
                      <textarea
                        value={descriptions[activityId] || ""}
                        onChange={(event) =>
                          setDescriptions((current) => ({
                            ...current,
                            [activityId]: event.target.value,
                          }))
                        }
                        required
                      />
                    </label>
                  </li>
                );
              })}
            </ol>
          )}
        </section>
        <br />
        <button type="submit" disabled={loading}>
          {loading
            ? "Saving..."
            : isEditing
              ? "Save changes"
              : "Create plan"}
        </button>
        <button
          type="button"
          onClick={() =>
            navigate(
              isEditing
                ? `/events/${eventId}/plans/${planId}`
                : `/events/${eventId}`,
            )
          }
          disabled={loading}
        >
          Cancel
        </button>
      </form>
      {error ? <p className="error">{error}</p> : null}
    </div>
  );
}

export default PlanForm;
