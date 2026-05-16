import { NavLink, Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <BookOpen size={28} />
          <span>EduPortal</span>
        </Link>
        <div className="nav-links">
          <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink>
          <NavLink to="/subjects" className="nav-link">Subjects</NavLink>
          <NavLink to="/mock-tests" className="nav-link">Mock Tests</NavLink>
          <NavLink to="/score-card" className="nav-link">Score Card</NavLink>
          <NavLink to="/contact" className="nav-link">Contact</NavLink>
          <NavLink to="/login" className="btn btn-primary" style={{color: 'white', textDecoration: 'none'}}>Login</NavLink>
        </div>
      </div>
    </nav>
  );
}
