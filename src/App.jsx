import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import UserRoute from "./components/UserRoute";
import NotFound from "./pages/NotFound";
import ProfilePage from "./pages/ProfilePage";

// auth
import SignupPage from "./pages/auth/SignupPage";
import SignInPage from "./pages/auth/SigninPage";

// events
import Homepage from "./pages/Homepage";
import EventDetails from "./pages/events/EventDetails";
import EventForm from "./pages/admin/EventForm";

// plans
import PlanDetails from "./pages/plans/PlanDetails";
import PlanForm from "./pages/plans/PlanForm";
import Dashboard from "./pages/Dashboard";

// activities
import ActivityDetails from "./pages/activities/ActivityDetails";
import ActivityList from "./pages/activities/ActivityList";
import ActivityForm from "./pages/admin/ActivityForm";
import LocationForm from "./pages/admin/LocationForm";
import ItemForm from "./pages/admin/ItemForm";

function App() {
  return (
    <div>
      <Navbar />
      <div className="mx-auto max-w-5xl px-5 py-8">
      <Routes>
        {/* auth */}
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route
          path="/profile"
          element={
            <UserRoute>
              <ProfilePage />
            </UserRoute>
          }
        />

        {/* events */}
        <Route path="/" element={<Homepage />} />
        <Route path="/events/:eventId" element={<EventDetails />} />

        {/* activities */}
        <Route
          path="/events/:eventId/activities"
          element={<ActivityList />}
        />
        <Route
          path="/events/:eventId/activities/:activityId"
          element={<ActivityDetails />}
        />

        {/* plans */}
        <Route
          path="/events/:eventId/plans/new"
          element={
            <UserRoute>
              <PlanForm />
            </UserRoute>
          }
        />
        <Route
          path="/events/:eventId/plans/:planId"
          element={<PlanDetails />}
        />
        <Route
          path="/events/:eventId/plans/:planId/edit"
          element={
            <UserRoute>
              <PlanForm />
            </UserRoute>
          }
        />

        {/* saved dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* admin */}
        <Route
          path="/admin/events/new"
          element={
            <AdminRoute>
              <EventForm />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/events/:eventId/edit"
          element={
            <AdminRoute>
              <EventForm />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/events/:eventId/locations/new"
          element={
            <AdminRoute>
              <LocationForm />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/events/:eventId/activities/new"
          element={
            <AdminRoute>
              <ActivityForm />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/events/:eventId/activities/:activityId/edit"
          element={
            <AdminRoute>
              <ActivityForm />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/events/:eventId/activities/:activityId/items/new"
          element={
            <AdminRoute>
              <ItemForm />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/events/:eventId/activities/:activityId/items/:itemId/edit"
          element={
            <AdminRoute>
              <ItemForm />
            </AdminRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </div>
    </div>
  );
}

export default App;
