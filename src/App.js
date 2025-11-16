import { useState } from "react";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import UploadPost from "./pages/UploadPost"; // your upload component
import Feed from "./pages/Feed"; // your feed component
import { getUserProfile } from "./backend/firebase";

function App() {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(true);
  const [showUpload, setShowUpload] = useState(false);

  const handleLogin = async (authUser) => {
    try {
      const profile = await getUserProfile(authUser.uid);
      setUser(profile);
    } catch (err) {
      console.error("Failed to fetch user profile:", err);
    }
  };

  if (user) {
    return (
      <div style={{ maxWidth: "700px", margin: "2rem auto", padding: "0 1rem" }}>
        {/* Profile Card */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "1rem",
            border: "1px solid #ccc",
            borderRadius: "12px",
            marginBottom: "2rem",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
          }}
        >
          <img
            src={user.photoURL || "/default-avatar.png"}
            alt="Profile"
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              objectFit: "cover",
              marginRight: "1rem"
            }}
          />
          <div style={{ flex: 1 }}>
            <h2 style={{ margin: 0 }}>{user.username || user.email}</h2>
            <p style={{ margin: "0.2rem 0" }}>School: {user.school}</p>
          </div>
          <button
            onClick={() => setUser(null)}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#f44336",
              color: "white",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        </div>

        {/* Upload Section */}
        <div style={{ marginBottom: "2rem" }}>
          {showUpload ? (
            <div>
              <UploadPost onClose={() => setShowUpload(false)} userId={user.uid} />
              <button
                onClick={() => setShowUpload(false)}
                style={{
                  marginTop: "1rem",
                  padding: "0.5rem 1rem",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#f44336",
                  color: "white",
                  cursor: "pointer"
                }}
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowUpload(true)}
              style={{
                padding: "0.5rem 1rem",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#2196F3",
                color: "white",
                cursor: "pointer",
                width: "100%"
              }}
            >
              Create New Post
            </button>
          )}
        </div>

        {/* Feed */}
        <Feed />
      </div>
    );
  }

  // Login / Signup
  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      {showLogin ? <Login onLogin={handleLogin} /> : <SignUp />}
      <p style={{ marginTop: "1rem" }}>
        {showLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <button
          onClick={() => setShowLogin(!showLogin)}
          style={{
            padding: "0.3rem 0.6rem",
            borderRadius: "6px",
            border: "1px solid #4CAF50",
            backgroundColor: "#fff",
            color: "#4CAF50",
            cursor: "pointer"
          }}
        >
          {showLogin ? "Sign Up" : "Login"}
        </button>
      </p>
    </div>
  );
}

export default App;
