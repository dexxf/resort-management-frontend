import ConsoleLayout from '../layouts/ConsoleLayout.jsx'
import Overview from '../features/dashboard/Overview.jsx'
import Branches from '../features/dashboard/Branches.jsx'
import FrontDesk from '../features/guests/FrontDesk.jsx'
import Payments from '../features/reservations/Payments.jsx'
import Restaurant from '../features/restaurant/Restaurant.jsx'
import Store from '../features/inventory/Store.jsx'
import Reports from '../features/reports/Reports.jsx'
import Staff from '../features/dashboard/Staff.jsx'
import { Routes, Route, Navigate } from 'react-router-dom'
import GuestLayout from '../layouts/GuestLayout.jsx'
import Home from '../pages/Home.jsx'
import SignIn from '../features/authentication/SignIn.jsx'
import ChooseProfile from '../features/authentication/ChooseProfile.jsx'
import ResortSearch from '../features/rooms/ResortSearch.jsx'
import ResortDetail from '../features/rooms/ResortDetail.jsx'
import Reservation from '../features/reservations/Reservation.jsx'
import MyTrips from '../features/reservations/MyTrips.jsx'
import Register from '../features/authentication/Register.jsx'
import ResetPassword from '../features/authentication/ResetPassword.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<GuestLayout />}>
        <Route index element={<Home />} />
        <Route path="home" element={<Home />} />
        <Route path="sign-in" element={<SignIn />} />
        <Route path="choose-profile" element={<ChooseProfile />} />
        <Route path="resorts" element={<ResortSearch />} />
        <Route path="resorts/amihan-cove" element={<ResortDetail />} />
        <Route path="reserve" element={<Reservation />} />
        <Route path="trips" element={<MyTrips />} />
        <Route path="register" element={<Register />} />
        <Route path="reset-password" element={<ResetPassword />} />
        <Route path="*" element={<p>This screen isn’t built yet.</p>} />
      </Route>
      <Route path="console" element={<ConsoleLayout />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<Overview />} />
        <Route path="branches" element={<Branches />} />
        <Route path="front-desk" element={<FrontDesk />} />
        <Route path="payments" element={<Payments />} />
        <Route path="restaurant" element={<Restaurant />} />
        <Route path="store" element={<Store />} />
        <Route path="reports" element={<Reports />} />
        <Route path="staff" element={<Staff />} />
      </Route>
    </Routes>
  )
}
