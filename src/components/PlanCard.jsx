import {Link} from 'react-router'

function PlanCard({ plan }) {
    return (
        <div>
            <p>Average Rating: {plan.averageStars}</p>
            <p>Total Ratings: {plan.starsCount}</p>
            <h4>Activities:</h4>
            {plan.activities.map((activity, index) => (
                <div key={activity._id}>
                    <p>{activity.name}</p>
                    <p>{plan.descriptions?.[index] || "No description provided."}</p>
                </div>
            ))}
            <Link to={`/events/${plan.oneEvent._id}/plans/${plan._id}`}>View Details</Link>
        </div>
    )
}

export default PlanCard
