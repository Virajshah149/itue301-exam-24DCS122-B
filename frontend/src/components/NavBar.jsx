import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function NavBar() {
  const { customer, token, role, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="brand-link">
          Swift<span>Parcel</span>
        </Link>
      </div>
      <div className="navbar-links">
        {!token ? (
          <Link to="/" className="nav-link">Login</Link>
        ) : (
          <>
            <Link to="/book" className="nav-link">Book Parcel</Link>
            <Link to="/my-parcels" className="nav-link">My Parcels</Link>
            {role === 'agent' && (
              <Link to="/agent" className="nav-link nav-link-agent">Agent Panel</Link>
            )}
            <span className="nav-user">Hi, {customer?.name || 'User'}</span>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
