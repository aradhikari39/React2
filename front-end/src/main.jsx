import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'


// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCdl8dWk9TLoRIs4Wm5cSPYHiUsxcXvE7g",
  authDomain: "full-stack-react-398a1.firebaseapp.com",
  projectId: "full-stack-react-398a1",
  storageBucket: "full-stack-react-398a1.firebasestorage.app",
  messagingSenderId: "755782691586",
  appId: "1:755782691586:web:cf8260b54e0eb29b33b01b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
