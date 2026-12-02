function ActivityCard({ activity }) {
  if (!activity) {
    return null;
  }

  return (
    <div className="activity-card">
      <h2>{activity.name}</h2>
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