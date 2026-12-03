function ActivityTimeline({ activities = [], descriptions = [] }) {
  if (activities.length === 0) {
    return <p>No activities in this plan.</p>;
  }

  return (
    <ol className="ml-3 border-l-2 border-teal-200">
      {activities.map((activity, index) => (
        <li
          key={activity?._id || activity || index}
          className="relative ml-6 pb-6 last:pb-0"
        >
          <span
            aria-hidden="true"
            className="absolute -left-[2.05rem] top-1 h-4 w-4 rounded-full border-2 border-white bg-teal-600 ring-2 ring-teal-600"
          />
          <h3>{activity?.name || "Activity"}</h3>
          <p className="mt-1">{descriptions[index] || "No description provided."}</p>
          {activity?.location ? (
            <p className="mt-1 text-sm text-slate-600">
              Location: {activity.location}
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export default ActivityTimeline;
