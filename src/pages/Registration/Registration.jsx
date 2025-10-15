/** @format */

import {useState} from 'react';
import {useNavigate} from 'react-router-dom';

function Registration () {
  const [error, setError] = useState ('');
  const [userData, setUserData] = useState ({});
  const navigate = useNavigate ();

  const handleRegistration = e => {
    e.preventDefault ();
    const newObj = {
      name: e.target.name.value,
      email: e.target.email.value,
      password: e.target.password.value,
    };
    setUserData (newObj);

    if (!newObj.name || !newObj.email || !newObj.password) {
      setError ('Please fill in all fields');
      return;
    }
    setError ('');
    navigate ('/login', {state: newObj});
    e.target.reset ();
  };

  return (
    <div className="register-container">
      <form
        onSubmit={handleRegistration}
        className={error ? 'login-form error' : 'register-form'}
      >
        <h2>Create Account</h2>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your full name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter password"
          />
        </div>
        {error && <div className="error-message">{error}</div>}
        <button type="submit" className="btn-register">
          Register
        </button>

        <p className="login-text">
          Already have an account? <a href="/login">Login</a>
        </p>
      </form>
    </div>
  );
}

export default Registration;
