// Minimal service worker so the app can be installed and receive shared links.
// It caches nothing: the videos stream from YouTube, Instagram and TikTok anyway.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
