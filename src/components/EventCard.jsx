import { Link } from "react-router";
import { getMediaUrl } from "../services/mediaService";

function EventCard({ event }) {
  const image = event.photo && event.photo.length > 0 ? event.photo[0] : null;

  return (
    <Link to={`/events/${event._id}`}>
      {image ? (
        <img src={getMediaUrl(image)} alt={event.title} width="200" />
      ) : null}
      <h2>{event.title}</h2>
      <p>{event.price === 0 ? "Free" : `${event.price} BHD`}</p>
      <p>
        ⭐ {event.averageStars || 0} ({event.starsCount || 0})
      </p>
    </Link>
  );
}

export default EventCard;
