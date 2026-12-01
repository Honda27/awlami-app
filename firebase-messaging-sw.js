/* FCM background handler — شبكة أولامي */
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');

firebase.initializeApp({
  apiKey: "AIzaSyA04ouAcwWskWTvmwjPCyLtjtvCXE_2Wf0",
  authDomain: "olami-family.firebaseapp.com",
  projectId: "olami-family",
  storageBucket: "olami-family.firebasestorage.app",
  messagingSenderId: "884028507726",
  appId: "1:884028507726:web:f6cf0b6bb7240bb8d2651f"
});

var messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  var n = (payload && payload.notification) || {};
  self.registration.showNotification(n.title || 'شبكة أولامي', {
    body: n.body || '',
    icon: './icon.svg',
    dir: 'rtl',
    lang: 'ar'
  });
});
