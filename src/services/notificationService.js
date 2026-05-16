// Сервис локальных уведомлений (expo-notifications)
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export const requestNotificationPermissions = async () => {
  try {
    const { status: existing } = await Notifications.getPermissionsAsync();
    let finalStatus = existing;
    if (existing !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.DEFAULT,
      });
    }
    return finalStatus === 'granted';
  } catch (e) {
    console.warn('Notifications permission error:', e);
    return false;
  }
};

export const scheduleDailyReminder = async (hour = 9, minute = 0) => {
  await cancelAllReminders();
  return Notifications.scheduleNotificationAsync({
    content: {
      title: 'FitTrack',
      body: 'Время записать тренировку и калории!',
    },
    trigger: { hour, minute, repeats: true },
  });
};

export const cancelAllReminders = async () => {
  await Notifications.cancelAllScheduledNotificationsAsync();
};
