import {useNavigate} from 'react-router-dom';

function Friends({friends, setFriends}) {
  const navigate = useNavigate ();

  const deleteFriend = id => {
    const updated = friends.filter (friend => friend.id !== id);
    setFriends (updated);
  };

  if (friends.length === 0) {
    return <h2 className="txt-friends">No friends added yet</h2>;
  }

  return (
    <div className="friends-container">
      <h2 className="txt-friends">My Friends</h2>
      <ul className="allusers">
        {friends.map (friend => (
          <li key={friend.id}>
            <strong>{friend.firstName} {friend.lastName}</strong> {friend.email}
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
