import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import SignInCard from "./components/SignInCard";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
// import Dashboard from "./components/Dashboard";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard/*" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}
