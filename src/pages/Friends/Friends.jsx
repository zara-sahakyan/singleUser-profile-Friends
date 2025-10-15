import {useEffect, useState} from 'react';
import {useNavigate} from 'react-router-dom';

function Friends () {
  const [friends, setFriends] = useState ([]);
  const navigate = useNavigate ();

  useEffect (() => {
    const stored = JSON.parse (localStorage.getItem ('friends')) || [];
    setFriends (stored);
  }, []);

  const deleteFriend = id => {
    const updated = friends.filter (friend => friend.id !== id);
    setFriends (updated);
    localStorage.setItem ('friends', JSON.stringify (updated));
  };

  if (friends.length === 0) {
    return (
      <div className="friends-container">
        <h2>No friends added yet</h2>
      </div>
    );
  }

  return (
    <div className="friends-container">
      <h2>My Friends</h2>
      <ul className="allusers">
        {friends.map (friend => (
          <li key={friend.id}>
            <strong>{friend.firstName} {friend.lastName}</strong>
            {friend.email}
            <div className="btn-wrapper">
              <button
                className="btn-register"
                onClick={() => navigate (`/profile/${friend.id}`)}
              >
                View
              </button>
              <button
                className="btn-register ml-10"
                onClick={() => deleteFriend (friend.id)}
              >
                Delete
              </button>
            </div>

          </li>
        ))}
      </ul>
    </div>
  );
}

export default Friends;
