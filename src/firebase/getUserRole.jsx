import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "./config";
export const getUserRole = async (uid) => {
  if (!db || !auth?.currentUser || auth.currentUser.uid !== uid) return null;
  const snapshot = await getDoc(doc(db, "users", uid));
  return snapshot.exists() ? snapshot.data().roleName : null;
};
