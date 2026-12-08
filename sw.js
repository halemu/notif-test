self.onnotificationclick = event => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window" }).then(tabs => {
      if (tabs.length) {
        tabs[0].postMessage("sw: click " + event.notification.title);
        return tabs[0].focus();
      }
      return clients.openWindow("./");
    })
  );
};
