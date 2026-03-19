export async function requestPermission() {
  if (!("Notification" in window)) return false;
  const permission = await Notification.requestPermission();
  return permission === "granted";
}

export function show(title, options = {}) {
  if (Notification.permission === "granted") {
    new Notification(title, options);
    if (options.vibrate && navigator.vibrate) {
      navigator.vibrate(options.vibrate);
    }
  }
}
