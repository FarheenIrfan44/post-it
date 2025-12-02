import React from "react";
import { useNavigate } from "react-router-dom";
import { usePosts } from "../context/PostsContext";
import { useAuth } from "../context/AuthContext";
import PostCard from "../components/PostCard/PostCard";
import SidePanel from "../components/SidePanel/sidePanel";
import RightPanel from "../components/SidePanel/rightPanel";
import { faSearch } from "@fortawesome/free-solid-svg-icons/faSearch";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./PostsPage.css";

const PostsPage = () => {
  const { posts, isLoading, error } = usePosts();
  const { currentUser, signOut } = useAuth();
  const navigate = useNavigate();
  if (isLoading)
    return <h1 style={{ textAlign: "center" }}>Loading Posts...</h1>;
  if (error)
    return (
      <h1 style={{ textAlign: "center", color: "red" }}>Error: {error}</h1>
    );

  return (
    <div style={{ display: "flex", gap: "0px", margin: "0px" }}>
      <div
        className="side-panel"
        style={{
          width: "350px",
          height: "100vh",
          padding: "10px",
          marginTop: "100px",
        }}
      >
        <SidePanel name={currentUser?.name} email={currentUser?.email} />
      </div>

      <div style={{ maxWidth: "700px", margin: "20px 0px", padding: "20px" }}>
        <header
          style={{
            marginBottom: "20px",
            borderBottom: "1px solid #eee",
            paddingBottom: "0px",
          }}
        >
          <div>
            {currentUser ? (
              <>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBo: '20px'
                  }}
                >
                  <div>
                    <span
                      style={{
                        marginRight: "15px",
                        fontWeight: "bold",
                        fontSize: "1.5rem",
                      }}
                    >
                      Welcome, {currentUser.name}!
                    </span>
                  </div>

                  <div className="main-btn">
                    <button
                      onClick={() => navigate("/posts/new")}
                      style={{
                        marginRight: "10px",
                        padding: "10px 15px",
                        backgroundColor: "#162D3A",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      Create Post
                    </button>
                    <button
                      onClick={signOut}
                      style={{
                        padding: "10px 15px",
                        backgroundColor: "#D8E1FC",
                        color: "BLACK",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
              <h2 style={{marginTop: '0px', padding: '0px'}}>Login to post.</h2>
              <button
                className="main-btn"
                onClick={() => navigate("/auth")}
                style={{
                  padding: "10px 15px",
                  backgroundColor: "#162D3A",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Sign In / Sign Up
              </button>
              </>
            )}
          </div>
        </header>

        {posts.length === 0 ? (
          <p style={{ textAlign: "center" }}>
            No posts found. Be the first to create one!
          </p>
        ) : (
          posts.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>

      <div className="search-bar">
        <div
          style={{
            backgroundColor: "white",
            marginTop: "30px",
            padding: "10px 15px",
            borderRadius: "25px",
            display: "flex",
            alignItems: "center",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <FontAwesomeIcon
            icon={faSearch}
            style={{ color: "grey" }}
          ></FontAwesomeIcon>

          <input
            type="text"
            placeholder="Search..."
            style={{
              border: "none",
              outline: "none",
              flex: 1,
              fontSize: "14px",
              fontFamily: "Outfit",
            }}
          />
        </div>
        <div className="rightSide-panel">
          <RightPanel />
        </div>
      </div>
    </div>
);
};

export default PostsPage;
