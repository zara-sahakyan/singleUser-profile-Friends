/** @format */

import {Route, Routes} from 'react-router-dom';
import Layout from '../Layout';
import Login from '../Login/Login';
import Registration from '../Registration/Registration';
import Profile from '../Profile/Profile';
import SingleUser from '../SingleUser/SingleUser';
import Friends from '../Friends/Friends';
import {useState} from 'react';

function AppRouter () {
  const [friends, setFriends] = useState ([]);
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Registration />} />
        <Route path="login" element={<Login />} />
        <Route path="profile" element={<Profile />} />
        <Route
          path="profile/:id"
          element={<SingleUser friends={friends} setFriends={setFriends} />}
        />
        <Route
          path="friends"
          element={<Friends friends={friends} setFriends={setFriends} />}
        />
      </Route>
    </Routes>
  );
}

export default AppRouter;
