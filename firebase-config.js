<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyA8IxqiHoxxPW0JlUVxy8p1f5kM5wfLClE",
    authDomain: "marostore-d2fb4.firebaseapp.com",
    projectId: "marostore-d2fb4",
    storageBucket: "marostore-d2fb4.firebasestorage.app",
    messagingSenderId: "541935540237",
    appId: "1:541935540237:web:1eda8e991c2c45c2225d44",
    measurementId: "G-WHYWD16HP7"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>