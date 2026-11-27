<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDABNVAOGRPj2zv-dzNAg_ObKhdSo59PRU",
    authDomain: "vexystore.firebaseapp.com",
    projectId: "vexystore",
    storageBucket: "vexystore.firebasestorage.app",
    messagingSenderId: "510984122823",
    appId: "1:510984122823:web:f363ac16b3dfd1eb9ba9e2",
    measurementId: "G-36P43M5BHL"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>