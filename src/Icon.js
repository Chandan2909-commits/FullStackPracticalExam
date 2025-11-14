import React from 'react';
import UserProfile from './UserProfile';

function Icon({ username }) {
  return (
    <div>
      <span>👤</span>
      <UserProfile username={username} />
    </div>
  );
}

export default Icon;
