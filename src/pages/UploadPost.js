import { useState } from "react";
import { db } from "../backend/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { uploadFileToCloudinary } from "../backend/cloudinary";

export default function UploadPost({ userId, onClose }) {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [course, setCourse] = useState("");
  const [type, setType] = useState("text");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);

    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
      setType(selectedFile.type.includes("image") ? "image" : "pdf");
    } else {
      setPreview(null);
      setType("text");
    }
  };

  const handleUpload = async () => {
    setError("");
    setSuccess("");

    if (!text && !file) {
      setError("You must provide text or a file to upload.");
      return;
    }

    try {
      let fileUrl = null;
      if (file) {
        fileUrl = await uploadFileToCloudinary(file);
      }

      await addDoc(collection(db, "posts"), {
        userId,
        course,
        type,
        text: text || "",
        fileUrl,
        timestamp: serverTimestamp(),
      });

      setSuccess("Post uploaded successfully!");
      setText("");
      setFile(null);
      setPreview(null);
      setCourse("");
      setType("text");

      if (onClose) onClose();
    } catch (err) {
      console.error("Upload failed:", err);
      setError(err.message);
    }
  };

  return (
    <div style={{
      maxWidth: "500px",
      margin: "2rem auto",
      padding: "2rem",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      backgroundColor: "#fff"
    }}>
      <h2 style={{ marginBottom: "1rem", color: "#333", textAlign: "center" }}>Create Post</h2>

      <input
        type="text"
        placeholder="Course / Category"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        style={{
          display: "block",
          width: "100%",
          padding: "0.5rem",
          marginBottom: "1rem",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      />

      <textarea
        placeholder="Write your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          display: "block",
          width: "100%",
          height: "100px",
          padding: "0.5rem",
          marginBottom: "1rem",
          borderRadius: "8px",
          border: "1px solid #ccc",
          resize: "vertical"
        }}
      />

      <input
        type="file"
        onChange={handleFileChange}
        style={{ display: "block", marginBottom: "1rem" }}
      />

      {preview && (
        type === "image" ? (
          <img
            src={preview}
            alt="Preview"
            style={{ maxWidth: "100%", borderRadius: "8px", marginBottom: "1rem" }}
          />
        ) : (
          <p style={{ marginBottom: "1rem" }}>File ready to upload: {file.name}</p>
        )
      )}

      <div style={{ display: "flex", gap: "1rem" }}>
        <button
          onClick={handleUpload}
          style={{
            flex: 1,
            padding: "0.75rem",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#2196F3",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Upload
        </button>

        {onClose && (
          <button
            onClick={onClose}
            style={{
              flex: 1,
              padding: "0.75rem",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#f44336",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Cancel
          </button>
        )}
      </div>

      {error && <p style={{ color: "red", marginTop: "1rem", textAlign: "center" }}>{error}</p>}
      {success && <p style={{ color: "green", marginTop: "1rem", textAlign: "center" }}>{success}</p>}
    </div>
  );
}
