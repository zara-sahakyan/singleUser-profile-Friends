/** @format */
import {NavLink} from 'react-router-dom';
import './Nav.css';

function Nav () {
  return (
    <header className="header">
      <nav className="nav">
        <NavLink className="nav-link" to="/">Registration</NavLink>
        <NavLink className="nav-link" to="/login">Login</NavLink>
        <NavLink className="nav-link" to="/profile">Profile</NavLink>
        <NavLink className="nav-link" to="/friends">Friends</NavLink>
      </nav>
    </header>
  );
}

export default Nav;
