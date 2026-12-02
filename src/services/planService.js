import api from "./api";

export async function getPlans(eventId){
    const response = await api.get(`/plans`)
    return response.data
}

export async function getMyPlans() {
    const response = await api.get('/plans/mine')
    return response.data
}

export async function getPlan(planId){
    const response = await api.get(`/plans/${planId}`)
    return response.data
}

export async function createPlan(planBody){
    const response = await api.post('/plans',planBody)
    return response.data
}

export async function updatePlan(planId, planBody){
    const response = await api.put(`/plans/${planId}`,planBody)
    return response.data
}

export async function deletePlan(planId){
    const response = await api.delete(`/plans/${planId}`)
}


export async function savePlan(planId){
    const response = await api.post(`/plans/${planId}/save`)
    return response.data
}

export async function unsavePlan(planId){
    const response = await api.delete(`/plans/${planId}/save`)
    return response.data
}

export async function ratePlan(planId, starsBody){
    const response = await api.post(`/plans/${planId}/stars`, starsBody)
    return response.data
}

export async function updatePlanRating(planId,starsBody){
    const response = await api.put(`/plans/${planId}/stars`, starsBody)
    return response.data
}

export async function getSavedPlans(){
    const response = await api.get(`/plans/saved-plans`)
    return response.data
}
