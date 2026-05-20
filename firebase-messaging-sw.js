importScripts("https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js");

firebase.initializeApp({
   apiKey: "AIzaSyBEFbfoWz7FV_cqp4qXN_653rmni0fVbfY",
  authDomain: "impressive-store.firebaseapp.com",
  projectId: "impressive-store",
  storageBucket: "impressive-store.firebasestorage.app",
  messagingSenderId: "344690082473",
  appId: "1:344690082473:web:9702c6434769a4a15d9fb8",
  measurementId: "G-S9WH77K0XZ"
});

const messaging = firebase.messaging();

messaging.setBackgroundMessageHandler(function (payload) {
    const promiseChain = clients
        .matchAll({
            type: "window",
            includeUncontrolled: true
        })
        .then(windowClients => {
            for (let i = 0; i < windowClients.length; i++) {
                const windowClient = windowClients[i];
                windowClient.postMessage(payload);
            }
        })
        .then(() => {
            const title = payload.notification.title;
            const options = {
                body: payload.notification.score
              };
            return registration.showNotification(title, options);
        });
    return promiseChain;
});
self.addEventListener('notificationclick', function (event) {
    console.log('notification received: ', event)
});