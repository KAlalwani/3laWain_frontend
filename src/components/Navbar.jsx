import { Link } from "react-router";
import { useAuth } from "../context/useAuth";

function Navbar() {
  const { logout, user } = useAuth();

  return (
    <nav className="flex flex-wrap items-center gap-5 bg-teal-800 px-6 py-4 text-white" aria-label="Main navigation">
      <Link to="/" className="mr-auto font-title text-3xl font-bold text-amber-300">
        3laWain
        {user?.role === "admin" ? (
          <span className="ml-2 text-sm font-medium text-white">Admin</span>
        ) : null}
      </Link>
      <Link to="/" className="hover:text-amber-300">Events</Link>
      {user ? (
        <>
          {user.role === "admin" ? (
            <Link to="/admin/events/new" className="hover:text-amber-300">+ New Event</Link>
          ) : (
            <Link to="/profile" className="hover:text-amber-300">Profile</Link>
          )}

          <button type="button" onClick={logout}>
            Sign Out
          </button>
        </>
      ) : (
        <>
          <Link to="/sign-up" className="hover:text-amber-300">Sign Up</Link>
          <Link to="/sign-in" className="hover:text-amber-300">Sign In</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;
