    import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
    import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBwYohsq9BUx4Mcj8PxE8RlyWiLsC-xR20",
    authDomain: "paola-cinestar.firebaseapp.com",
    projectId: "paola-cinestar",
    storageBucket: "paola-cinestar.firebasestorage.app",
    messagingSenderId: "111027187765",
    appId: "1:111027187765:web:a49c66f3c675277d41c17c"
    
  };

  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);

  export {db};