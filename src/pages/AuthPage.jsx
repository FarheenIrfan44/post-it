import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm/AuthForm'

const AuthPage = () => {

  const [isSignIn, setIsSignIn] = useState(true);
  const [message,setMessage] = useState('');
  const {currentUser, signIn, signUp} = useAuth();
  const navigate = useNavigate();
  let userList = [];

  useEffect(() => {
    if(currentUser){
      navigate('/posts');
    }

  }, [currentUser, navigate]);

  

  const handleSubmit = (credentials) =>{
    let result;
    if(isSignIn){
      result = signIn(credentials.email, credentials.password);
    } else {
      result = signUp(credentials.name, credentials.email, credentials.password);
    }
    setMessage(result.message);
  };
  return (
    <div style={{display: 'flex', justifyContent: 'center',alignItems: 'center', minHeight: '100vh',}}>
    <div style={{padding: '20px 50px', width: '400px', backgroundColor: 'white', borderRadius: '8px'}}>
      <h1 style={{ textAlign: 'left', margin:'20px 0px', fontWeight: '700' }}>{isSignIn ? 'Welcome Back.' : 'New to Post It.'}</h1>
      <p style={{textAlign: 'left', marginTop: '20px' , marginBottom: '40px', fontSize: '0.9rem'}}>Sign {isSignIn ? 'In' : 'Up'} to start posting.</p>
      {message && <p style={{ textAlign: 'center', color: message.includes('successful') ? 'green' : 'red' }}>{message}</p>}
      <AuthForm isSignIn={isSignIn} onSubmit={handleSubmit} />
      <p style={{ textAlign: 'center', marginTop: '20px',fontSize: '1rem' }}>
        {isSignIn ? "Don't have an account? " : "Already have an account? "}
        <button onClick={() => { setIsSignIn(!isSignIn); setMessage(''); }} style={{ background: 'none', border: 'none', color: 'blue', cursor: 'pointer',fontSize: '1rem' }}>
          {isSignIn ? "Sign Up" : "Sign In"}
        </button>
      </p>
    </div>
    </div>
  );
}

export default AuthPage
