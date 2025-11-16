import { useEffect, useState } from "react";
import { db } from "../backend/firebase";
import { collection, query, orderBy, onSnapshot, doc, getDoc } from "firebase/firestore";
import { likePost } from "../backend/likes"; // your like function

export default function Feed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("timestamp", "desc"));

    const unsubscribe = onSnapshot(q, async (snapshot) => {
      const postsData = await Promise.all(
        snapshot.docs.map(async (docSnap) => {
          const data = docSnap.data();
          let username = data.userId;
          let photoURL = "/default-avatar.png"; // fallback avatar

          try {
            const userDoc = await getDoc(doc(db, "users", data.userId));
            if (userDoc.exists()) {
              const userData = userDoc.data();
              username = userData.username || data.userId;
              photoURL = userData.photoURL || photoURL;
            }
          } catch (err) {
            console.error("Failed to fetch user profile for post:", err);
          }

          return { id: docSnap.id, ...data, username, photoURL };
        })
      );
      setPosts(postsData);
    });

    return () => unsubscribe();
  }, []);

  const handleLike = async (postId) => {
    try {
      await likePost(postId);
    } catch (err) {
      console.error("Failed to like post:", err);
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "1.5rem", textAlign: "center", color: "#333" }}>Feed</h1>
      {posts.length === 0 && <p style={{ textAlign: "center", color: "#777" }}>No posts yet.</p>}
      {posts.map(post => (
        <div
          key={post.id}
          style={{
            borderRadius: "12px",
            padding: "1rem",
            marginBottom: "1.5rem",
            boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
            backgroundColor: "#fff",
            transition: "transform 0.2s",
          }}
        >
          {/* Header: Avatar + Username */}
          <div style={{ display: "flex", alignItems: "center", marginBottom: "0.75rem" }}>
            <img
              src={post.photoURL}
              alt={post.username}
              style={{
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                objectFit: "cover",
                marginRight: "0.75rem",
                border: "1px solid #ccc"
              }}
            />
            <div>
              <strong style={{ fontSize: "1rem", color: "#222" }}>{post.username}</strong>
              <p style={{ margin: 0, fontSize: "0.85rem", color: "#555" }}>
                {post.timestamp?.toDate().toLocaleString() || ""}
              </p>
            </div>
          </div>

          {/* Course */}
          {post.course && <p style={{ fontWeight: "bold", marginBottom: "0.5rem" }}>Course: {post.course}</p>}

          {/* Content */}
          {post.type === "text" && <p style={{ lineHeight: "1.5", color: "#333" }}>{post.text}</p>}
          {post.type === "image" && post.fileUrl && (
            <img
              src={post.fileUrl}
              alt="Post"
              style={{ maxWidth: "100%", borderRadius: "8px", marginTop: "0.5rem" }}
            />
          )}
          {post.type === "pdf" && post.fileUrl && (
            <p style={{ marginTop: "0.5rem" }}>
              <a href={post.fileUrl} target="_blank" rel="noopener noreferrer" style={{ color: "#2196F3" }}>
                View PDF
              </a>
            </p>
          )}

          {/* Like button */}
          <button
            onClick={() => handleLike(post.id)}
            style={{
              marginTop: "0.5rem",
              padding: "0.3rem 0.6rem",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "#ff4081",
              color: "white",
              cursor: "pointer"
            }}
          >
            ❤️ Like {post.likes || 0}
          </button>
        </div>
      ))}
    </div>
  );
}