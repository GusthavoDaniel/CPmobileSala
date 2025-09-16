import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowAlert: true, shouldPlaySound: false, shouldSetBadge: false })
});

export async function ensurePermission() {
  if (!Device.isDevice) return false;
  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') return false;
  }
  return true;
}

export async function scheduleTaskNotification({ id, title, when }) {
  const ok = await ensurePermission();
  if (!ok || !when) return null;
  return Notifications.scheduleNotificationAsync({
    content: { title: '⏰ ' + title, body: 'Lembrete da tarefa' },
    trigger: new Date(when) // date/hora absoluta
  });
}

export async function cancelAllNotifications() {
  return Notifications.cancelAllScheduledNotificationsAsync();
}
