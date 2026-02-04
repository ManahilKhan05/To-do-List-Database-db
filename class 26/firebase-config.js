// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBp3IprzuB7jd2e9MBmUKx1Vwfx8HayRC8",
  authDomain: "to-do-app-database-7dc80.firebaseapp.com",
  projectId: "to-do-app-database-7dc80",
  storageBucket: "to-do-app-database-7dc80.firebasestorage.app",
  messagingSenderId: "333564632151",
  appId: "1:333564632151:web:747112e476f44a092dd712",
  measurementId: "G-XQVN4E4BEN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);