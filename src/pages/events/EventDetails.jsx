import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  deleteEventById,
  getEventById,
  getSavedEvents,
  saveEvent,
  unsaveEvent,
  rateEvent,
  updateEventRating,
  getMyEventRating,
} from "../../services/eventService";
import { deleteLocation } from "../../services/locationService";
import { getAllPlans } from "../../services/planService";
import { getMediaUrl } from "../../services/mediaService";
import { useAuth } from "../../context/useAuth";
import SaveButton from "../../components/SaveButton";
import StarRating from "../../components/StarRating";
import LocationForm from "../admin/LocationForm";
import ActivityList from "../../pages/activities/ActivityList";

function EventDetails() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingEvent, setDeletingEvent] = useState(false);
  const [error, setError] = useState("");
  const [showLocationForm, setShowLocationForm] = useState(false);
  const [editingLocationId, setEditingLocationId] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [eventResponse, plansResponse] = await Promise.all([
          getEventById(eventId),
          getAllPlans(eventId),
        ]);
        setEvent(eventResponse.event);
        setPlans(plansResponse);
      } catch (err) {
        const message =
          err.response?.data?.message ||
          err.message ||
          "Could not load this event";
        setError(message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [eventId]);

  function handleLocationSaved(location) {
    setEvent((current) => {
      const locations = current.locations || [];
      const exists = locations.some((entry) => entry._id === location._id);

      return {
        ...current,
        locations: exists
          ? locations.map((entry) =>
              entry._id === location._id ? location : entry,
            )
          : [...locations, location],
      };
    });
    setShowLocationForm(false);
    setEditingLocationId(null);
  }

  const [isSaved, setIsSaved] = useState(false);
  const [myStars, setMyStars] = useState(0);
  const [hasRated, setHasRated] = useState(false);
  const [ratingLoadedFor, setRatingLoadedFor] = useState(null);
  const [ratingLoadFailedFor, setRatingLoadFailedFor] = useState(null);
  const [actionError, setActionError] = useState("");
  const canInteract = Boolean(user) && user.role !== "admin";
  const ratingStatusKey = user ? `${eventId}:${user._id}` : null;

  // check if the logged in user already saved this event
  useEffect(() => {
    if (!canInteract) return;

    async function checkSaved() {
      const [savedResult, ratingResult] = await Promise.allSettled([
        getSavedEvents(),
        getMyEventRating(eventId),
      ]);
      const errors = [];

      if (savedResult.status === "fulfilled") {
        setIsSaved(
          savedResult.value.some((oneEvent) => oneEvent._id === eventId),
        );
      } else {
        errors.push(
          savedResult.reason?.response?.data?.message ||
            "Could not load saved events",
        );
      }

      if (ratingResult.status === "fulfilled") {
        setMyStars(ratingResult.value.stars);
        setHasRated(ratingResult.value.hasRated);
        setRatingLoadedFor(ratingStatusKey);
      } else {
        setRatingLoadFailedFor(ratingStatusKey);
        errors.push(
          ratingResult.reason?.response?.data?.message ||
            "Could not load your event rating",
        );
      }

      setActionError(errors.join(". "));
    }

    checkSaved();
  }, [canInteract, eventId, ratingStatusKey]);

  async function handleSave() {
    try {
      await saveEvent(eventId);
      setIsSaved(true);
      setActionError("");
    } catch (err) {
      if (err.response?.status === 409) {
        setIsSaved(true);
        setActionError("");
        return;
      }
      setActionError(err.response?.data?.message || "Could not save event");
    }
  }

  async function handleUnsave() {
    try {
      await unsaveEvent(eventId);
      setIsSaved(false);
      setActionError("");
    } catch (err) {
      if (err.response?.status === 404) {
        setIsSaved(false);
        setActionError("");
        return;
      }
      setActionError(err.response?.data?.message || "Could not unsave event");
    }
  }

  async function handleRate(stars) {
    try {
      if (hasRated) {
        await updateEventRating(eventId, stars);
      } else {
        await rateEvent(eventId, stars);
      }
      setMyStars(stars);
      setHasRated(true);
      setActionError("");

      // refresh average stars and count
      const data = await getEventById(eventId);
      setEvent(data.event);
    } catch (err) {
      setActionError(err.response?.data?.message || "Could not rate event");
    }
  }

  async function handleDeleteLocation(locationId) {
    if (!window.confirm("Remove this location from the event?")) return;
    try {
      await deleteLocation(eventId, locationId);
      setEvent((current) => ({
        ...current,
        locations: current.locations.filter(
          (location) => location._id !== locationId,
        ),
      }));
    } catch (err) {
      setActionError(err.response?.data?.message || err.message);
    }
  }

  async function handleDeleteEvent() {
    if (!window.confirm(`Delete "${event.title}"? This cannot be undone.`)) {
      return;
    }

    setDeletingEvent(true);
    setActionError("");
    try {
      await deleteEventById(eventId);
      navigate("/");
    } catch (err) {
      setActionError(err.response?.data?.message || "Could not delete event");
    } finally {
      setDeletingEvent(false);
    }
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!event) return <p>Event not found</p>;

  const photos = event.photo || [];

  return (
    <div>
      <main>
        {photos.length ? (
          <div className="mb-6 flex gap-3 overflow-x-auto">
            {photos.map((photo, index) => (
              <img
                key={`${photo}-${index}`}
                src={getMediaUrl(photo)}
                alt={`${event.title} photo ${index + 1}`}
                className="h-72 rounded-xl object-cover"
              />
            ))}
          </div>
        ) : null}

        
        {user?.role === "admin" ? (
          <div className="my-3 flex flex-wrap items-center justify-between">
            <h1>{event.title}</h1>
            <div className="flex gap-3">
              <Link to={`/admin/events/${eventId}/edit`} className="inline-block rounded-lg border border-teal-700 bg-white px-4 py-2 text-teal-700 hover:bg-teal-50">Edit event</Link>
              <button
                type="button"
                onClick={handleDeleteEvent}
                disabled={deletingEvent}
                className="border-red-600 bg-white text-red-600 hover:bg-red-50"
              >
                {deletingEvent ? "Deleting..." : "Delete event"}
              </button>
            </div>
          </div>
        ) : <div className=" flex flex-wrap items-center justify-between">
          <h1>{event.title}</h1>
          <SaveButton
              isSaved={isSaved}
              onSave={handleSave}
              onUnsave={handleUnsave}
            />
        </div> 
        }
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 w-full">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-45">
              <p>{event.priceLabel || (event.price === 0 ? "Free" : `${event.price} BHD`)}</p>
              <p>
                ⭐ {event.averageStars} ({event.starsCount})
              </p>
            </div>
          
          <div className="w-full">
          </div>
          </div>
        </div>

        

        <div>
          <p className="mb-3">{event.description}</p>
          <p>Start Date: {new Date(event.startDate).toLocaleDateString()}</p>
          <p>End Date: {new Date(event.endDate).toLocaleDateString()}</p>
          <p>
            Time: {event.startTime} - {event.endTime}
          </p>
        </div>
<div className="flex">
  <div className="mt-3 ml-auto">
    {canInteract && (
      <>
        {ratingLoadedFor === ratingStatusKey ? (
          <StarRating value={myStars} onRate={handleRate} />
        ) : (
          <p>
            {ratingLoadFailedFor === ratingStatusKey
              ? "Your rating could not be loaded."
              : "Loading your rating..."}
          </p>
        )}
      </>
    )}
    {actionError && <p>{actionError}</p>}
  </div>
</div>
        {event.accommodations && event.accommodations.length > 0 ? (
          <>
            <h3 className="mt-4">Accommodations</h3>
            <ul className="list-inside list-disc">
              {event.accommodations.map((oneAccommodation, index) => (
                <li key={index}>{oneAccommodation}</li>
              ))}
            </ul>
          </>
        ) : null}

        <section>
          {user?.role === "admin" ? (
            <>
              <div className="mb-3 flex items-center justify-between">
                <h2>Locations</h2>
                <button
                  type="button"
                  onClick={() => {
                    setEditingLocationId(null);
                    setShowLocationForm(true);
                  }}
                >
                  Add Location
                </button>
              </div>
              {showLocationForm ? (
                <LocationForm
                  key={editingLocationId ?? "new"}
                  locationId={editingLocationId}
                  onSaved={handleLocationSaved}
                  onCancel={() => {
                    setShowLocationForm(false);
                    setEditingLocationId(null);
                  }}
                />
              ) : null}
            </>
          ) :           <h2>Locations</h2>
}
          {(event.locations || []).length === 0 ? (
            <p>No locations yet.</p>
          ) : (
            <ul>
              {(event.locations || []).map((oneLocation) => (
                <li key={oneLocation._id} className="mb-3 rounded-lg border border-slate-200 bg-white p-4">
                  <h3>{oneLocation.name || "Unnamed location"}</h3>
                  <p>GPS: {oneLocation.gps}</p>
                  {oneLocation.instructions?.length ? (
                    <ul>
                      {oneLocation.instructions.map(
                        (instruction, index) => (
                          <li key={`${oneLocation._id}-${index}`}>
                            {instruction}
                          </li>
                        ),
                      )}
                    </ul>
                  ) : null}
                  {user?.role === "admin" ? (
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingLocationId(oneLocation._id);
                          setShowLocationForm(true);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteLocation(oneLocation._id)}
                      >
                        Remove from event
                      </button>
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
          
        </section>

        <ActivityList activities={event.activities} eventId={eventId} />

        <section>
          
          {user?.role !== "admin" ? (
            <div className="my-3 flex flex-wrap items-center justify-between">
              <h2>Plans</h2>
              <button
                type="button"
                onClick={() => navigate(`/events/${eventId}/plans/new`)}
              >
                Add Plan
              </button>
            </div>
          ) : <h2>Plans</h2>}
          {plans.length === 0 ? (
            <p>No plans yet.</p>
          ) : (
            <ul>
              {plans.map((onePlan) => (
                <li key={onePlan._id} className="mb-3 rounded-lg border border-slate-200 bg-white p-4">
                  <Link to={`/events/${eventId}/plans/${onePlan._id}`} className="text-teal-700 hover:underline">
                    {onePlan.activities.length} activities
                  </Link>{" "}
                  ⭐ {onePlan.averageStars} ({onePlan.starsCount})
                </li>
              ))}
            </ul>
          )}
          
        </section>
      </main>
    </div>
  );
}

export default EventDetails;
