import { db, storage } from "./firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

// Dummy AI summary & quiz generator
const generateAISummaryAndQuiz = async (text) => {
  const summary = text ? text.slice(0, 100) + "..." : "";
  const quiz = text ? [{ question: "What is the main topic of the post?", answer: summary }] : [];
  return { summary, quiz };
};

// Upload post (text, image, or PDF)
export const uploadPost = async ({ file, text, course, userId, type }) => {
  let fileUrl = null;

  if (file) {
    const fileRef = ref(storage, `posts/${file.name}`);
    await uploadBytes(fileRef, file);
    fileUrl = await getDownloadURL(fileRef);
  }

  const { summary, quiz } = await generateAISummaryAndQuiz(text);

  await addDoc(collection(db, "posts"), {
    type,        // "text" | "image" | "pdf"
    fileUrl,
    text,
    summary,
    quiz,
    course,
    userId,
    timestamp: serverTimestamp(),
    likes: 0
  });
};