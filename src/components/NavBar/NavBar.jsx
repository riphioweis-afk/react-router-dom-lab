import { Link } from 'react-router-dom';
import './NavBar.css';

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <span className="brand-icon">📮</span>
          <span className="brand-text">PostBox</span>
        </div>
        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/mailboxes" className="nav-link">Mailboxes</Link>
          <Link to="/new-mailbox" className="nav-link nav-link-primary">New Mailbox</Link>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;