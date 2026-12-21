// Shows push notifications for new expenses claims and opens the admin page when tapped.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'New expenses claim', {
    body: d.body || 'A coach has submitted a claim.',
    icon: '/icon-192.png', badge: '/icon-192.png', data: { url: d.url || '/admin.html' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/admin.html';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if (c.url.includes('/admin.html')) { c.navigate(url); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
