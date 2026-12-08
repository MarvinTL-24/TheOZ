import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyCgwP6TLL1shGUh23wtXwa9VYhbuH7JYcM",
  authDomain: "theoz-20c18.firebaseapp.com",
  projectId: "theoz-20c18",
  storageBucket: "theoz-20c18.firebasestorage.app",
  messagingSenderId: "585125885151",
  appId: "1:585125885151:web:dbceafef0cd09b40f9256a",
  measurementId: "G-6MQK8R4MS0"
};

const app = initializeApp(firebaseConfig);

isSupported().then((supported) => {
  if (supported) {
    getAnalytics(app);
  }
}).catch(() => {});
