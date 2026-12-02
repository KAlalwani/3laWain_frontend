function ActivityCard({ activity }) {
  if (!activity) {
    return null;
  }

  return (
    <div className="block h-full overflow-hidden rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-700">
      <h2 className="mt-0 mb-1 text-xl">{activity.name}</h2>
      <p>{activity.location}</p>
      <p>
        {activity.startDate
          ? new Date(activity.startDate).toLocaleDateString()
          : null}
        {activity.startDate && activity.endDate ? " – " : null}
        {activity.endDate
          ? new Date(activity.endDate).toLocaleDateString()
          : null}
      </p>
      <p>
        {activity.startTime} – {activity.endTime}
      </p>
    </div>
  );
}

export default ActivityCard;