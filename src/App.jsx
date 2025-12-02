import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PostsProvider } from './context/PostsContext';
import PostsPage from './pages/PostsPage';
import AuthPage from './pages/AuthPage';
import NewPostPage from './pages/NewPostPage';


const AppContent = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/posts" replace />} />
        <Route path="/posts" element={<PostsPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/posts/new" element={<NewPostPage />} />
        <Route path="/posts/edit/:id" element={<NewPostPage />} />
      </Routes>
    </Router>
  );
};


const App = () => (
  <AuthProvider>
    <PostsProvider>
      <AppContent />
    </PostsProvider>
  </AuthProvider>
);

export default App;