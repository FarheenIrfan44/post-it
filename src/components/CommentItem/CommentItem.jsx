import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { usePosts } from '../../context/PostsContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash, faSave, faTimes, faPen } from '@fortawesome/free-solid-svg-icons';

const CommentItem = ({ comment, postId }) => {
  const { currentUser } = useAuth();
  const { deleteComment, editComment } = usePosts();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(comment.body);
  const isAuthor = currentUser && currentUser.id === comment.userId;

  const handleEditSave = () => {
    if (editText.trim() && editText !== comment.body) {
      editComment(postId, comment.id, editText);
    }
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this comment?")) {
      deleteComment(postId, comment.id);
    }
  };

  return (
    <div style={{  padding: '5px 4px', fontSize: '0.9rem'}}>
      <p style={{ margin: '0 0 5px', backgroundColor: '#ecf0f4ff', borderRadius: '4px', padding: '8px' }}>
        <strong>{comment.authorName || comment.email}:</strong>

        {isEditing ? (
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            style={{ width: '98%', minHeight: '50px', display: 'block', fontFamily:'Outfit' }}
          />
        ) : (
          <span style={{ marginLeft: '5px' }}>{comment.body}</span>
        )}
      </p>

      {isAuthor && (
        <div style={{ fontSize: '0.8em', fontFamily: 'Outfit' }}>
          {isEditing ? (
            <>
              <button onClick={handleEditSave} style={{ marginRight: '5px', color: 'blue', border: 'none', background: 'none', cursor: 'pointer' }}>Save</button>
              <button onClick={() => setIsEditing(false)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Cancel</button>
            </>
          ) : (
            <>
            <div style={{display: 'flex', justifyContent: 'end', marginTop: '2px'}}>
              <button onClick={() => setIsEditing(true)} style={{ marginRight: '5px', color: 'blue', background: 'none',border: 'none', cursor: 'pointer' }}>
                <FontAwesomeIcon icon={faPen} style={{ marginRight: '5px' }} />Edit</button>
              <button onClick={handleDelete} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>
                <FontAwesomeIcon icon={faTrash} style={{ marginRight: '5px' }} />Delete</button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default CommentItem;