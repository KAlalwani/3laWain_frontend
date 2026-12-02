import React from 'react'
import {Link} from 'react-router'

function PlanCard({ plan }) {
    return (
        <div>
            <h3>{plan.descriptions}</h3>
            <p>Average Rating: {plan.averageStars}</p>
            <p>Total Ratings: {plan.starsCount}</p>
            <h4>Activities:</h4>
            {plan.activities.map((activity) => (
                <p key={activity._id}>{activity.name}</p>
            ))}
            <Link to={`/events/${plan.oneEvent._id}/plans/${plan._id}`}>View Details</Link>
        </div>
    )
}

export default PlanCard
