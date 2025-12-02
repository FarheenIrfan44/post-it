import React, { useState } from 'react';
import { usePosts } from '../../context/PostsContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons/faPaperPlane';

const CommentForm = ({ postId }) => {
  const [content, setContent] = useState('');
  const { addComment } = usePosts();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (content.trim()) {
      addComment(postId, content);
      setContent('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: '10px 6px', display: 'flex', height: '40px' }}>
      <input
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write a comment..."
        style={{ flexGrow: 1, padding: '6px', marginRight: '10px', border: 'none',backgroundColor: '#f2f1f1ff', borderRadius: '10px', fontFamily: 'Outfit' }}
        required
      />
      <button type="submit" style={{ padding: '13px 12px', backgroundColor: '#162D3A', color: 'white', border: 'none', borderRadius: '100px', cursor: 'pointer' }}>
        <FontAwesomeIcon icon={faPaperPlane}></FontAwesomeIcon> 
      </button>
    </form>
  );
};

export default CommentForm;