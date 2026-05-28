
const firebaseConfig = {
  apiKey: "AIzaSyBgJeLjJLuuzA7w2Fz2YM0A96XkJnKMnOc",
  authDomain: "dimenciogestudiospg.firebaseapp.com",
  projectId: "dimenciogestudiospg",
  storageBucket: "dimenciogestudiospg.firebasestorage.app",
  messagingSenderId: "3558526214",
  appId: "1:3558526214:web:e4f236bb3c39ec985de287",
  measurementId: "G-ME2CDYNPQD"
};

// Inicializar Firebase
const app = firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

console.log('✅ Firebase configurado correctamente');

