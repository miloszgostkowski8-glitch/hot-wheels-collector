export async function requestNotificationPermission() {
  if (!("Notification" in window)) {
    return false;
  }

  if (Notification.permission === "granted") {
    return true;
  }

  if (Notification.permission === "denied") {
    return false;
  }

  const permission = await Notification.requestPermission();

  return permission === "granted";
}

export function showNotification(title, message) {
  if (!("Notification" in window)) {
    return false;
  }

  if (Notification.permission !== "granted") {
    return false;
  }

  new Notification(title, {
    body: message,
    icon: "./icons/icon-192.png"
  });

  return true;
}

export function notifyRelease(name, date) {
  return showNotification(
    "Premiera Hot Wheels",
    `${name} - planowana data: ${date}`
  );
}

export function notifyReminder(message) {
  return showNotification(
    "HOT WHEELS COLLECTOR",
    message
  );
}

export function getNotificationStatus() {
  if (!("Notification" in window)) {
    return "Niedostępne";
  }

  return Notification.permission;
    }
