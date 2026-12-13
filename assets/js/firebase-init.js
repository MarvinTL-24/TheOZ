/* Deferred Firebase Analytics — loads only after first user interaction
   to keep initial LCP, TBT, and network critical path 100% clean. */
(function () {
    'use strict';

    let started = false;
    const EVENTS = ['pointerdown', 'keydown', 'scroll', 'touchstart'];

    function loadFirebase() {
        if (started) return;
        started = true;
        EVENTS.forEach((ev) => window.removeEventListener(ev, loadFirebase));

        const firebaseConfig = {
            apiKey: 'AIzaSyCgwP6TLL1shGUh23wtXwa9VYhbuH7JYcM',
            authDomain: 'theoz-20c18.firebaseapp.com',
            projectId: 'theoz-20c18',
            storageBucket: 'theoz-20c18.firebasestorage.app',
            messagingSenderId: '585125885151',
            appId: '1:585125885151:web:dbceafef0cd09b40f9256a',
            measurementId: 'G-6MQK8R4MS0'
        };

        Promise.all([
            import('https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js'),
            import('https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js')
        ]).then(([appMod, analyticsMod]) => {
            const app = appMod.initializeApp(firebaseConfig);
            return analyticsMod.isSupported().then((ok) => {
                if (ok) analyticsMod.getAnalytics(app);
            });
        }).catch(() => {});
    }

    EVENTS.forEach((ev) => window.addEventListener(ev, loadFirebase, { once: true, passive: true }));
})();
