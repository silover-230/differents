// Service worker : reçoit les notifications et les affiche sur l'iPhone ou le PC.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let d = { titre: "Differents", texte: "Un petit rappel." };
  try { if (e.data) d = Object.assign(d, e.data.json()); } catch (err) {}
  e.waitUntil(self.registration.showNotification(d.titre, {
    body: d.texte || d.body, icon: "icon-192.png", data: { url: d.url || "./" }
  }));
});

// Toucher la notification ouvre Differents à la bonne page (par exemple la routine à faire)
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./", self.registration.scope).href;
  e.waitUntil((async () => {
    const fenetres = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const f of fenetres) {
      if ("navigate" in f) { try { await f.navigate(url); return f.focus(); } catch (err) {} }
    }
    return self.clients.openWindow(url);
  })());
});
