import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import CreateDonation from "./pages/CreateDonation";
import DonationsList from "./pages/DonationsList";
import Profile from "./pages/Profile";
import ImpactBoard from "./pages/ImpactBoard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create" element={<CreateDonation />} />
        <Route path="/donations" element={<DonationsList />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/impact" element={<ImpactBoard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;