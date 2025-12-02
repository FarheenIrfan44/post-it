import React from 'react';
import UserCard from '../UserCard/userCard';
import LatestNews from '../LatestNews/latestNews';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const SidePanel = () => {
  const { currentUser, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <div>
      <UserCard
        name={currentUser?.name}
        email={currentUser?.email}
        currentUser={currentUser}
        onCreatePost={() => navigate('/posts/new')}
        onSignOut={signOut}
        onSignIn={() => navigate('/auth')}
      />
      <LatestNews />
    </div>
  );
};

export default SidePanel;
