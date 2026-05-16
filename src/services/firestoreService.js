// Работа с Firestore: тренировки, приёмы пищи, цели
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  doc,
  setDoc,
  getDoc,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import { db } from './firebaseConfig';

// ===== ТРЕНИРОВКИ =====
export const addWorkout = (uid, data) => {
  return addDoc(collection(db, 'users', uid, 'workouts'), {
    ...data,
    createdAt: Date.now(),
  });
};

export const subscribeWorkouts = (uid, cb) => {
  const q = query(
    collection(db, 'users', uid, 'workouts'),
    orderBy('createdAt', 'desc')
  );
  return onSnapshot(q, (snap) => {
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    cb(items);
  });
};

// ===== ПРИЁМЫ ПИЩИ =====
export const addMeal = (uid, data) => {
  return addDoc(collection(db, 'users', uid, 'meals'), {
    ...data,
    createdAt: Date.now(),
  });
};

export const subscribeMeals = (uid, cb) => {
  const q = query(
    collection(db, 'users', uid, 'meals'),
    orderBy('createdAt', 'desc')
  );
  return onSnapshot(q, (snap) => {
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    cb(items);
  });
};

// ===== ЦЕЛИ / ПРОФИЛЬ =====
export const updateGoals = (uid, goals) => {
  return setDoc(doc(db, 'users', uid), goals, { merge: true });
};

export const subscribeProfile = (uid, cb) => {
  return onSnapshot(doc(db, 'users', uid), (snap) => {
    cb(snap.exists() ? snap.data() : null);
  });
};
