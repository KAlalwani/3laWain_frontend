import React from 'react'
import {useState, useEffect} from 'react'
import {getAllPlans} from '../services/planService'
import PlanCard from './PlanCard'

function PlanList({ eventId }) {

  const [plans, setPlans] = useState([])
  async function fetchPlans() {
    const response = await getAllPlans(eventId)
    setPlans(response)
}

useEffect(() => {
    fetchPlans()
}, [eventId])

  return (
    <div>
    {plans.map((onePlan) => (
            <PlanCard key={onePlan._id} plan={onePlan} />
        ))}
    </div>
  )
}

export default PlanList
