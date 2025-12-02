import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { usePosts } from "../../context/PostsContext";
import CommentItem from "../CommentItem/CommentItem";
import CommentForm from "../CommentForm/CommentForm";
import { faEllipsis, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit } from "@fortawesome/free-solid-svg-icons/faEdit";

const PostCard = ({ post }) => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { deletePost } = usePosts();

  const author = post.authorName || `User ID: ${post.userId}`;
  const isAuthor = currentUser && post.userId === currentUser.id;

  const handleDelete = () => {
    if (
      window.confirm(
        `Are you sure you want to delete the post: "${post.title}"?`
      )
    ) {
      deletePost(post.id);
    }
  };

  const handleEdit = () => {
    navigate(`/posts/edit/${post.id}`);
  };

  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    setShowMenu((prev) => !prev);
  };

  return (
    <div
      style={{
        border: "1px solid white",
        padding: "15px",
        marginBottom: "20px",
        marginTop: "40px",
        borderRadius: "20px",
        backgroundColor: "white",
        boxShadow: "0 0 8px rgba(0,0,0,0.1)"
      }}
    >
      <div style={{ display: "flex", gap: "20px" }}>
        <div>
          <img
            src="src/assets/images/3.png"
            alt="Profile picture"
            style={{ width: "50px", borderRadius: "4px" }}
          />
        </div>

        <div
          style={{ display: "flex", flex: 1, justifyContent: "space-between" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "start",
              justifyContent: "center",
              flexDirection: "column",
            }}
          >
            <p style={{ fontSize: "0.7em", color: "#abaaaaff", margin: "0px" }}>
              Posted by
            </p>
            <p style={{ margin: "0px", fontWeight: "700" }}>{author}</p>
          </div>
          <div>
            <div style={{ position: "relative" }}>
              {isAuthor && (
                <>
                  <FontAwesomeIcon
                    icon={faEllipsis}
                    style={{ cursor: "pointer" }}
                    onClick={toggleMenu}
                  />

                  {showMenu && (
                    <div
                      style={{
                        position: "absolute",
                        top: "20px",
                        right: "0",
                        backgroundColor: "white",
                        border: "1px solid #ccc",
                        borderRadius: "6px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                        padding: "8px",
                        zIndex: 10,
                      }}
                    >
                      <button
                        onClick={handleEdit}
                        style={{
                          display: "flex",
                          gap:'4px',
                          padding: "8px 12px",
                          width: "100%",
                          background: "none",
                          border: "none",
                          textAlign: "left",
                          cursor: "pointer",
                        }}
                      >
                        <FontAwesomeIcon icon={faEdit}></FontAwesomeIcon> Edit
                      </button>

                      <button
                        onClick={handleDelete}
                        style={{
                          display: "flex",
                          gap: '4px',
                          padding: "8px 12px",
                          width: "100%",
                          background: "none",
                          border: "none",
                          textAlign: "left",
                          cursor: "pointer",
                          color: "red",
                          
                        }}
                      >
                        <FontAwesomeIcon icon={faTrash}></FontAwesomeIcon>Delete
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <h3>{post.title}</h3>

      <p style={{width: '100%'}}>{post.content}</p>

      {isAuthor && (
        <div style={{ marginBottom: "15px", display: "none" }}>
          <button
            onClick={handleEdit}
            style={{
              marginRight: "10px",
              padding: "8px 12px",
              backgroundColor: "black",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            style={{
              padding: "8px 12px",
              backgroundColor: "#dc3545",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Delete
          </button>
        </div>
      )}

      <div style={{ marginTop: "0px" }}>
        <h4>Comments ({post.comments.length})</h4>
        {post.comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} postId={post.id} />
        ))}
      </div>
      {currentUser ? (
        <CommentForm postId={post.id} />
      ) : (
        <p style={{ fontStyle: "italic", color: "#777" }}>
          Sign in to comment.
        </p>
      )}
    </div>
  );
};

export default PostCard;
