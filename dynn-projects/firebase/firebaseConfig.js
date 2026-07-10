/* ==========================================================
   DYNN PROJECTS
   firebaseConfig.js
   Firebase Configuration
========================================================== */

/* ==========================================
   FIREBASE SDK
========================================== */

import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";

import { getFirestore }
from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

import { getAuth }
from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

import { getStorage }
from "https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js";

/* ==========================================
   FIREBASE CONFIG
========================================== */

/*
Replace the values below with your
Firebase Project configuration.

Firebase Console →
Project Settings →
General →
Your Apps →
SDK Setup
*/

const firebaseConfig = {

    apiKey: "YOUR_API_KEY",

    authDomain: "YOUR_PROJECT.firebaseapp.com",

    projectId: "YOUR_PROJECT_ID",

    storageBucket: "YOUR_PROJECT.appspot.com",

    messagingSenderId: "YOUR_SENDER_ID",

    appId: "YOUR_APP_ID"

};

/* ==========================================
   INITIALIZE
========================================== */

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const auth = getAuth(app);

const storage = getStorage(app);

/* ==========================================
   EXPORTS
========================================== */

export {

    app,

    db,

    auth,

    storage

};

console.log("🔥 Firebase Initialized Successfully");