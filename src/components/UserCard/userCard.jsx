import React from 'react';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const UserCard = ({ name, email, currentUser, onCreatePost, onSignOut, onSignIn }) => {
  return (
    <div style={{ marginBottom: '20px', backgroundColor: 'white', borderRadius: '20px', padding: '12px', textAlign: 'center', boxShadow: "0 0 8px rgba(0,0,0,0.1)" }}>
      <img
        style={{
          borderRadius: "130px",
          display: "block",
          margin: "0 auto",
          width: "100px",
        }}
        src="src/assets/images/7.png"
        alt="Profile picture"
      />

      <h2 style={{ borderBottom: '1px dotted gray', paddingBottom: '5px', marginTop: '10px' }}>
        {name || 'Guest'}
      </h2>

      {email && (
        <p style={{ margin: '5px 0' }}>
          <FontAwesomeIcon icon={faEnvelope} /> {email}
        </p>
      )}

      <p style={{textAlign: 'left'}}>Post it is a social app where you can post about anything you want.</p>

      {currentUser ? (
        <div style={{ marginTop: '15px' }}>
          <button
            onClick={onCreatePost}
            style={{
              marginRight: '10px',
              padding: '8px 12px',
              backgroundColor: '#162D3A',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Create Post
          </button>
          <button
            onClick={onSignOut}
            style={{
              padding: '8px 12px',
              backgroundColor: '#D8E1FC',
              color: 'black',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Sign Out
          </button>
        </div>
      ) : (
        <button
          onClick={onSignIn}
          style={{
            marginTop: '10px',
            padding: '8px 12px',
            backgroundColor: '#162D3A',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Sign In / Sign Up
        </button>
      )}
    </div>
  );
};

export default UserCard;
