import { useAuth } from "../context/useAuth"

function Dashboard() {
  const {user} = useAuth()
  return (
    <div>
        <h1>Welcome {user.username}</h1>
    </div>
  )
}

export default Dashboard