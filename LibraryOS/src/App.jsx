import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';

// 1. Import your actual page components from the pages directory
import Dashboard from './pages/dashboard';
import Members from './pages/members';
import Attendance from './pages/attendance';
import Fees from './pages/fee'; // Note: Your file explorer shows "fee.jsx"

export default function App() {
  // 2. Define navStyle to prevent the ReferenceError crash
  const navStyle = ({ isActive }) => ({
    color: isActive ? '#646cff' : '#ffffff',
    textDecoration: 'none',
    fontWeight: isActive ? 'bold' : 'normal'
  });

  return (
    <Router>
      <nav style={{ display: 'flex', gap: '1rem', padding: '1rem', background: '#1a1a2e' }}>
        <NavLink to="/" end style={navStyle}>Dashboard</NavLink>
        <NavLink to="/members" style={navStyle}>Members</NavLink>
        <NavLink to="/attendance" style={navStyle}>Attendance</NavLink>
        <NavLink to="/fees" style={navStyle}>Fees</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/members" element={<Members />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/fees" element={<Fees />} />
      </Routes>
    </Router>
  );
}