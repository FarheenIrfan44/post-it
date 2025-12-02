import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostsContext';

const NewPostPage = () => {
  const { currentUser } = useAuth();
  const { posts, createPost, editPost } = usePosts();
  const navigate = useNavigate();
  const { id } = useParams(); 
  const isEdit = !!id;
  const existingPost = isEdit ? posts.find(p => p.id === parseInt(id)) : null;
  const [title, setTitle] = useState(existingPost?.title || '');
  const [content, setContent] = useState(existingPost?.content || '');
  const [isAuthor, setIsAuthor] = useState(false);

  
  useEffect(() => {
    if (!currentUser) {
      navigate('/auth');
    } else if (isEdit && existingPost) {
      const authorCheck = existingPost.userId === currentUser.id; 
      setIsAuthor(authorCheck);
      if (!authorCheck) {
         alert("You are not authorized to edit this post.");
         navigate('/posts');
      }
    }
  }, [currentUser, navigate, isEdit, existingPost]);

  if (isEdit && !existingPost) return <div>Loading or Post not found...</div>;
  if (isEdit && existingPost && !isAuthor) return null; 

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    if (isEdit) {
      editPost(existingPost.id, title, content);
      alert('Post updated successfully!');
    } else {
      createPost(title, content);
      alert('Post created successfully!');
    }
    navigate('/posts');
  };

  const pageTitle = isEdit ? 'Edit Post' : 'Create New Post';

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px', border: '1px solid black', borderRadius: '5px', backgroundColor: 'white' }}>
      <h2 style={{textAlign: 'center'}}>{pageTitle}</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box',backgroundColor: '#F3F3F6', border: '1px solid black' , borderRadius: '4px' , fontFamily: 'Outfit' , fontSize:'1rem'}}
          />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows="10"
            placeholder='Enter post description here.....'
            style={{ width: '100%',  boxSizing: 'border-box', padding: '10px', backgroundColor: '#F3F3F6', borderRadius: '4px', resize: 'vertical', border: '1px solid black', fontFamily: 'Outfit' , fontSize:'1rem'}}
          />
        </div>
        <button type="submit" style={{ padding: '10px 15px', backgroundColor: 'black', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          {isEdit ? 'Save Changes' : 'Create Post'}
        </button>
      </form>
    </div>
  );
};

export default NewPostPage;