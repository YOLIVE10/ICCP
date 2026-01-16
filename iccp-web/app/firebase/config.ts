import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AizaSyAXMzoED7Glx72XQC8D-TUWxLJeR71c",
  authDomain: "iccp-guayabal.firebaseapp.com",
  projectId: "iccp-guayabal",
  storageBucket: "iccp-guayabal.appspot.com",
  messagingSenderId: "469035822072",
  appId: "1:469035822072:web:3af94ce64a1b97a6b440d",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
