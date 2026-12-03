import { Link } from "react-router";
import { getMediaUrl } from "../services/mediaService";

function EventCard({ event }) {
  const image = event.photo && event.photo.length > 0 ? event.photo[0] : null;

  return (
    <Link to={`/events/${event._id}`} className="block h-full overflow-hidden rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-700">
            <div className="relative inline-block w-full">
              <p className="absolute top-0 right-0 bg-white text-black p-2  rounded-bl-lg text-center">
                {event.priceLabel || (event.price === 0 ? "Free" : `${event.price} BHD`)}
              </p>
                    {image ? (
                      <img src={getMediaUrl(image)} alt={event.title} className="mb-3 block h-44 w-full rounded-lg bg-teal-100 object-cover" />
                    ) : (
                      <div className="mb-3 h-44 w-full rounded-lg bg-teal-100 object-cover" />
                    )}
            </div>
      <div className="mb-2 flex items-center justify-between">
        <h2 className="mt-0 mb-1 text-xl">{event.title}</h2><p>
          ⭐ {event.averageStars || 0} ({event.starsCount || 0})
        </p>
      </div>
        <p className="text-gray-600 line-clamp-2">{event.description}</p>


    </Link>
  );
}

export default EventCard;
