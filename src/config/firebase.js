import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAt5EHvSGpmxacLq2jj_Js-9JTkM3DWbQg",
  authDomain: "gobizapp-b9841.firebaseapp.com",
  projectId: "gobizapp-b9841",
  storageBucket: "gobizapp-b9841.firebasestorage.app",
  messagingSenderId: "365105624438",
  appId: "1:365105624438:web:19fc249f48818590ad7657",
  measurementId: "G-7MHMB66LMF",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
