
  // ✅ Firebase SDK imports
  import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
  import { getDatabase, ref, onChildAdded } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

  // ✅ Your Firebase config (replace with your real one)
      const firebaseConfig = {
      apiKey: "AIzaSyBP7YEgJsvvBvuNgZzCzI_kYswdkRb-Bvc",
      authDomain: "contact-me-743d2.firebaseapp.com",
      databaseURL: "https://contact-me-743d2-default-rtdb.asia-southeast1.firebasedatabase.app",
      projectId: "contact-me-743d2",
      storageBucket: "contact-me-743d2.firebasestorage.app",
      messagingSenderId: "128510662680",
      appId: "1:128510662680:web:0dd10bead8540969f48b6d"
    };

  const app = initializeApp(firebaseConfig);
  const db = getDatabase(app);

  const messagesTable = document.getElementById("messagesTable");

  // ✅ Load messages from Firebase
  const messagesRef = ref(db, "messages");
  onChildAdded(messagesRef, (snapshot) => {
    const data = snapshot.val();
    const row = `
      <tr>
        <td>${data.name}</td>
        <td>${data.email}</td>
        <td>${data.message}</td>
        <td>${new Date(data.timestamp).toLocaleString()}</td>
      </tr>
    `;
    messagesTable.innerHTML += row;
  });

  // ✅ Logout button
  document.getElementById("logoutBtn").addEventListener("click", () => {
    window.location.href = "login.html";
  });

