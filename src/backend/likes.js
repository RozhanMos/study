import { db } from "./firebase";
import { doc, updateDoc, increment } from "firebase/firestore";

// Like a post
export const likePost = async (postId) => {
  const postRef = doc(db, "posts", postId);
  await updateDoc(postRef, {
    likes: increment(1)
  });
};
