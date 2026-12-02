import { Link } from "react-router";
import { useAuth } from "../context/useAuth";

function Navbar() {
  const { logout, user } = useAuth();

  return (
    <nav aria-label="Main navigation">
      <Link to="/">Events</Link>
      {user ? (
        <>
          <Link to="/profile">Profile</Link>
          {user.role === "admin" ? (
            <Link to="/admin/events/new">+ New Event</Link>
          ) : null}

          <button type="button" onClick={logout}>
            Sign Out
          </button>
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
