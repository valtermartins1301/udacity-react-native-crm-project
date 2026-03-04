import Constants from 'expo-constants';
import { Platform } from 'react-native';

function isExpoGoRuntime() {
  return Constants.executionEnvironment === 'storeClient';
}

async function getNotificationsModule() {
  if (isExpoGoRuntime()) {
    return null;
  }

  return import('expo-notifications');
}

async function ensureAndroidNotificationChannel(Notifications: typeof import('expo-notifications')) {
  if (Platform.OS !== 'android') {
    return;
  }

  await Notifications.setNotificationChannelAsync('crm-reminders', {
    name: 'CRM Reminders',
    importance: Notifications.AndroidImportance.HIGH,
    vibrationPattern: [0, 250, 250, 250],
    lightColor: '#34D399',
  });
}

export async function configureNotifications(): Promise<void> {
  const Notifications = await getNotificationsModule();
  if (!Notifications) {
    return;
  }

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

export async function requestNotificationPermissions(): Promise<boolean> {
  const Notifications = await getNotificationsModule();
  if (!Notifications) {
    return false;
  }

  await ensureAndroidNotificationChannel(Notifications);

  const settings = await Notifications.getPermissionsAsync();
  if (settings.granted || settings.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL) {
    return true;
  }

  const request = await Notifications.requestPermissionsAsync();
  return request.granted || request.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL;
}

export async function scheduleCustomerReminder(
  customerName: string,
  reminderAt: string
): Promise<string | null> {
  const Notifications = await getNotificationsModule();
  if (!Notifications) {
    return null;
  }

  const hasPermission = await requestNotificationPermissions();
  if (!hasPermission) {
    return null;
  }

  const triggerDate = new Date(reminderAt);
  if (Number.isNaN(triggerDate.getTime())) {
    throw new Error('Invalid reminder date.');
  }

  if (triggerDate.getTime() <= Date.now()) {
    return null;
  }

  const notificationId = await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Customer Reminder',
      body: `Time to contact ${customerName}.`,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: triggerDate,
      channelId: 'crm-reminders',
    },
  });

  return notificationId;
}
