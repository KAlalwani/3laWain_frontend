import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { logout, user } = useAuth();
  return (
    <nav>
{/*       <Link to="/events/6b0d6336828e0c3e9894db77/activities">Activities</Link>
 */}      <Link to="/">Events</Link>
      {user ? (
        <>
          <Link to="/profile">Profile</Link>
          <Link to="/dashboard">Saved</Link>
          {/* only the admin can see this link */}
          {user.role === "admin" ? (
            <Link to="/admin/events/new">+ New Event</Link>
          ) : null}

          <button onClick={logout}>Sign Out</button>
        </>
      ) : (
        <>
          <Link to="/sign-up">Sign Up</Link>
          <Link to="/sign-in">Sign In</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;
