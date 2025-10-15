/** @format */
import './Profile.css';
import {useEffect, useState} from 'react';
import {useLocation, useNavigate} from 'react-router-dom';

function Profile () {
  const location = useLocation ();
  const navigate = useNavigate ();
  const loggedUser = location.state;

  const [apiUsers, setApiUsers] = useState ([]);

  useEffect (() => {
    const getUsers = async () => {
      const response = await fetch ('https://dummyjson.com/users');
      const data = await response.json ();
      setApiUsers (data.users);
    };
    getUsers ();
  }, []);

  if (!loggedUser) {
    return (
      <div className="profile-container">
        <h2>No user logged in</h2>
        <button className="btn-register" onClick={() => navigate ('/')}>
          Go to Registration
        </button>
      </div>
    );
  }

  const otherApiUsers = apiUsers.filter (
    user => user.email !== loggedUser.email
  );

  const showMore = id => {
    navigate (`${id}`);
  };

  return (
    <div className="profile-container">
      <h2>Welcome, {loggedUser.firstName || loggedUser.name}!</h2>
      <p><strong>Email:</strong> {loggedUser.email}</p>

      <hr />

      <h3>Other Users</h3>
      <ul className="allusers">
        {otherApiUsers.map (user => (
          <li key={user.id}>
            <strong>{user.firstName} {user.lastName}</strong> {user.email}
            <button
              className="btn-register"
              onClick={() => {
                showMore (user.id);
              }}
            >
              Show more
            </button>
          </li>
        ))}
      </ul>

      <button className="btn-register mt-20" onClick={() => navigate ('/')}>
        Log Out
      </button>
    </div>
  );
}

export default Profile;
