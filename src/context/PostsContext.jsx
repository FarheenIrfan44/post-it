import React, { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const PostsContext = createContext();
const POSTS_KEY = "myLocalPosts";

function loadSavedPosts() {
  const stored = localStorage.getItem(POSTS_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return [];
}

function savePosts(posts) {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

export const PostsProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedPosts = loadSavedPosts();
    if (savedPosts.length > 0) {
      setPosts(savedPosts);
      setIsLoading(false);
      return;
    }

    async function fetchAll() {
      try {
        const postRes = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );
        const fetchedPosts = await postRes.json();
        const limitedPosts = fetchedPosts.slice(0, 10);

        const commentRes = await fetch(
          "https://jsonplaceholder.typicode.com/comments"
        );
        const allComments = await commentRes.json();

        const finalPosts = limitedPosts.map((p) => {
          const postComments = allComments.filter((c) => c.postId === p.id);

          return {
            id: p.id,
            userId: p.userId,
            title: p.title,
            content: p.body,
            comments: postComments.map((c) => ({
              id: c.id,
              body: c.body,
              email: c.email,
              authorName: c.email.split("@")[0],
              userId: p.userId,
            })),
          };
        });

        setPosts(finalPosts);
        savePosts(finalPosts);
      } catch (err) {
        setError("Failed to load posts.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchAll();
  }, []);

  function updatePosts(newPosts) {
    setPosts(newPosts);
    savePosts(newPosts);
  }

  const createPost = (title, content) => {
    if (!currentUser) return;

    const newPost = {
      id: Date.now(),
      userId: currentUser.id,
      title,
      content,
      comments: [],
      authorName: currentUser.name,
    };

    const newList = [newPost, ...posts];
    updatePosts(newList);
  };

  const editPost = (postId, title, content) => {
    const newList = posts.map((p) =>
      p.id === postId ? { ...p, title, content } : p
    );
    updatePosts(newList);
  };

  const deletePost = (postId) => {
    const newList = posts.filter((p) => p.id !== postId);
    updatePosts(newList);
  };

  const addComment = (postId, text) => {
    if (!currentUser) return;

    const newComment = {
      id: Date.now(),
      body: text,
      email: currentUser.email,
      authorName: currentUser.name,
      userId: currentUser.id,
    };

    const newList = posts.map((p) => {
      if (p.id === postId) {
        return { ...p, comments: [...p.comments, newComment] };
      }
      return p;
    });

    updatePosts(newList);
  };

  const editComment = (postId, commentId, newText) => {
    const newList = posts.map((p) => {
      if (p.id !== postId) return p;
      const updatedComments = p.comments.map((c) =>
        c.id === commentId ? { ...c, body: newText } : c
      );
      return { ...p, comments: updatedComments };
    });

    updatePosts(newList);
  };

  const deleteComment = (postId, commentId) => {
    const newList = posts.map((p) => {
      if (p.id !== postId) return p;

      const updated = p.comments.filter((c) => c.id !== commentId);
      return { ...p, comments: updated };
    });

    updatePosts(newList);
  };

  return (
    <PostsContext.Provider
      value={{
        posts,
        isLoading,
        error,
        createPost,
        editPost,
        deletePost,
        addComment,
        editComment,
        deleteComment,
      }}
    >
      {children}
    </PostsContext.Provider>
  );
};

export const usePosts = () => useContext(PostsContext);
