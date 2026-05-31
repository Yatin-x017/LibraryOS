import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';

function Dashboard()  { return <div style={{padding:'2rem'}}><h1>Dashboard</h1></div>; }
function Members()    { return <div style={{padding:'2rem'}}><h1>Members</h1></div>; }
function Attendance() { return <div style={{padding:'2rem'}}><h1>Attendance</h1></div>; }
function Fees()       { return <div style={{padding:'2rem'}}><h1>Fees</h1></div>; }

export default function App() {
  return (
    <Router>
      <nav style={{ display:'flex', gap:'1rem', padding:'1rem', background:'#1a1a2e' }}>
        <NavLink to="/"           end style={navStyle}>Dashboard</NavLink>
        <NavLink to="/members"        style={navStyle}>Members</NavLink>
        <NavLink to="/attendance"     style={navStyle}>Attendance</NavLink>
        <NavLink to="/fees"           style={navStyle}>Fees</NavLink>
      </nav>

      <Routes>
        <Route path="/"           element={<Dashboard />} />
        <Route path="/members"    element={<Members />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/fees"       element={<Fees />} />
      </Routes>
    </Router>
  );
}

const navStyle = ({ isActive }) => ({
  color: isActive ? '#60a5fa' : '#ccc',
  textDecoration: 'none',
  fontWeight: isActive ? 600 : 400,
  fontFamily: 'sans-serif',
});