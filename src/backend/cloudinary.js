export async function uploadFileToCloudinary(file) {
  if (!file) return null;

  const data = new FormData();
  data.append("file", file); // your file object from input
  data.append("upload_preset", "unsigned_preset"); // the preset you created in Cloudinary

  try {
    const res = await fetch("https://api.cloudinary.com/v1_1/di5w1c4pt/upload", {
      method: "POST",
      body: data,
    });

    const json = await res.json();
    return json.secure_url; // the public URL of the uploaded file
  } catch (err) {
    console.error("Cloudinary upload error:", err);
    return null;
  }
}
