/** @format */

import {useEffect, useState} from 'react';
import {useNavigate, useParams} from 'react-router-dom';

function SingleUser () {
  const {id} = useParams ();
  const [user, setUser] = useState (null);
  const navigate = useNavigate ();

  useEffect (
    () => {
      const get = async () => {
        const result = await fetch (`https://dummyjson.com/users/${id}`);
        const data = await result.json ();
        setUser (data);
      };
      get ();
    },
    [id]
  );
  if (!user) return <p>Loading user details...</p>;

  const addToFriends = () => {
    const existing = JSON.parse (localStorage.getItem ('friends')) || [];

    const alreadyAdded = existing.some (f => f.id === user.id);
    if (!alreadyAdded) {
      existing.push (user);
      localStorage.setItem ('friends', JSON.stringify (existing));
    }

    navigate ('/friends');
  };
  return (
    <div className="single-user">
      <h1>
        <span className="single">{user.firstName} {user.lastName}</span>
      </h1>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Age:</strong> {user.age}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <button className="btn-register mt-20" onClick={addToFriends}>
        Add to Friend
      </button>
    </div>
  );
}

export default SingleUser;
