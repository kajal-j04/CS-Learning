// CyberSOC Hub configuration
// ----------------------------------------------------------------------------
// Leave FIREBASE_CONFIG as null to run without cloud sync: progress, notes and
// scores are then saved only in this browser (localStorage).
//
// To sync across devices, paste your Firebase web app config below (Firebase
// console → Project settings → Your apps → Web app → SDK setup and configuration).
// The apiKey in a Firebase web config is not a secret; access is protected by
// Firestore security rules (see firestore.rules) and Authorized domains.
// ----------------------------------------------------------------------------
window.FIREBASE_CONFIG = null;

/* Example — replace the values and remove the line above:
window.FIREBASE_CONFIG = {
  apiKey: "AIza...your-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
*/
