/** @format */

import {useEffect, useState} from 'react';
import {useLocation, useNavigate} from 'react-router-dom';

function Login () {
  const navigate = useNavigate ();
  const location = useLocation ();
  const [error, setError] = useState ('');

  const [email, setEmail] = useState ('');
  const [password, setPassword] = useState ('');

  const [userInfo, setUserInfo] = useState ([]);

  const registeredUser = location.state;

  useEffect (() => {
    const get = async () => {
      const result = await fetch ('https://dummyjson.com/users');
      const data = await result.json ();
      setUserInfo (data.users);
    };
    get ();
  }, []);

  const handleLogin = e => {
    e.preventDefault ();

    if (!registeredUser && userInfo.length === 0) {
      setError ('No registered user found. Please register first!');
      return;
    }

    const localMatch =
      registeredUser &&
      email === registeredUser.email &&
      password === registeredUser.password;

    const fetchedMatch = userInfo.find (
      user => user.email === email && user.password === password
    );

    if (localMatch || fetchedMatch) {
      setError ('');
      navigate ('/profile', {
        state: localMatch ? registeredUser : fetchedMatch,
      });
    } else {
      setError ('Invalid email or password!');
    }
  };

  return (
    <div className="login-container">
      <form
        onSubmit={handleLogin}
        className={error ? 'login-form error' : 'login-form'}
      >
        <h2>Login</h2>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email"
            onChange={e => setEmail (e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            onChange={e => setPassword (e.target.value)}
          />
        </div>
        {error && <div className="error-message">{error}</div>}
        <button type="submit" className="btn-login">
          Login
        </button>

        <p className="signup-text">
          Don’t have an account? <a href="/">Sign up</a>
        </p>
      </form>
    </div>
  );
}

export default Login;
