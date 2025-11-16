import { useState } from "react";
import { auth, db } from "../backend/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { uploadFileToCloudinary } from "../backend/cloudinary";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [school, setSchool] = useState("");
  const [profilePic, setProfilePic] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setProfilePic(file);
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  const handleSignUp = async () => {
    setError("");
    setSuccess("");

    if (!username) {
      setError("Username is required!");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      let photoURL = "";
      if (profilePic) {
        photoURL = await uploadFileToCloudinary(profilePic);
      }

      await setDoc(doc(db, "users", user.uid), {
        email,
        username,
        school,
        photoURL
      }, { merge: true });

      setSuccess("User registered successfully!");
      setEmail("");
      setPassword("");
      setUsername("");
      setSchool("");
      setProfilePic(null);
      setPreview(null);

    } catch (err) {
      console.error(err);
      setError("Failed to sign up. Please try again.");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f0f2f5",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "3rem",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          width: "350px",
          textAlign: "center",
        }}
      >
        <h1 style={{ marginBottom: "1.5rem", color: "#333" }}>Sign Up</h1>

        {preview && (
          <img
            src={preview}
            alt="Profile Preview"
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              marginBottom: "1rem",
              objectFit: "cover",
            }}
          />
        )}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={inputStyle}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />
        <input
          type="text"
          placeholder="School Name"
          value={school}
          onChange={(e) => setSchool(e.target.value)}
          style={inputStyle}
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ display: "block", marginBottom: "1rem", width: "100%" }}
        />

        <button
          onClick={handleSignUp}
          style={buttonStyle}
        >
          Sign Up
        </button>

        {error && <p style={{ color: "red", marginTop: "0.5rem" }}>{error}</p>}
        {success && <p style={{ color: "green", marginTop: "0.5rem" }}>{success}</p>}
      </div>
    </div>
  );
}

// Reusable styles
const inputStyle = {
  width: "100%",
  padding: "0.75rem",
  marginBottom: "1rem",
  borderRadius: "8px",
  border: "1px solid #ccc",
  outline: "none",
  fontSize: "1rem",
};

const buttonStyle = {
  width: "100%",
  padding: "0.75rem",
  backgroundColor: "#4CAF50",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  fontSize: "1rem",
  cursor: "pointer",
  transition: "background 0.3s",
};
