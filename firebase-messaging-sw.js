importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAqjh0wVy12bg8ZqOExgd23nKz1bMsLpo8",
  authDomain: "noortik-fb633.firebaseapp.com",
  projectId: "noortik-fb633",
  storageBucket: "noortik-fb633.firebasestorage.app",
  messagingSenderId: "634756583073",
  appId: "1:634756583073:web:390cb8b669409c55302ae0"
});

const messaging = firebase.messaging();
messaging.onBackgroundMessage(function(payload){
  self.registration.showNotification(payload.notification.title || 'NoorTik', {
    body: payload.notification.body || 'নতুন মেসেজ আইছে',
    icon: '/icon.png'
  });
});
