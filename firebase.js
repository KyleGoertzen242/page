
import { initializeApp, getApps } from
"https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import { getAuth } from
"https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import { getFirestore } from
"https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBrZTwbNcyZRIUaPXa1tuksDw3mwTI7E_o",
  authDomain: "friendcodeforum-fe84c.firebaseapp.com",
  projectId: "friendcodeforum-fe84c",
  storageBucket: "friendcodeforum-fe84c.firebasestorage.app",
  messagingSenderId: "134978263228",
  appId: "1:134978263228:web:5e25b25af65f088288d8b9"
};

const app = getApps().length
  ? getApps()[0]
  : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
