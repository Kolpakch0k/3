// Сервис аутентификации (email/password)
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebaseConfig';
import { usernameToEmail } from '../utils/validators';

export const registerWithUsername = async (username, password) => {
  const email = usernameToEmail(username);
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  // displayName
  await updateProfile(cred.user, { displayName: username });
  // профиль в Firestore
  await setDoc(doc(db, 'users', cred.user.uid), {
    nickname: username,
    createdAt: Date.now(),
    dailyCalorieGoal: 2000,
    dailyWorkoutGoal: 30,
  });
  return cred.user;
};

export const loginWithUsername = async (username, password) => {
  const email = usernameToEmail(username);
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
};

export const logout = () => signOut(auth);

export const subscribeAuth = (cb) => onAuthStateChanged(auth, cb);

export const getProfile = async (uid) => {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? snap.data() : null;
};
