import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
const channelId = "lich-viet";
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});
export async function schedule({ daily, events, ask, dailyTime = "07:00" }) {
  const wanted = new Map();
  const [hour, minute] = dailyTime.split(":").map(Number);
  if (daily)
    wanted.set("morning-" + dailyTime, {
      content: {
        title: "Lịch Việt",
        body: "Xem tử vi hôm nay",
        sound: "default",
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
        channelId,
      },
    });
  for (const { date, title } of events) {
    const at = new Date(date + "T07:00:00");
    if (!(at.getTime() > Date.now())) continue;
    wanted.set(date + "-" + title, {
      content: { title: "Lịch Việt · Ngày mai", body: title, sound: "default" },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: at,
        channelId,
      },
    });
  }
  if (wanted.size) {
    if (Platform.OS === "android")
      await Notifications.setNotificationChannelAsync(channelId, {
        name: "Lịch Việt",
        importance: Notifications.AndroidImportance.DEFAULT,
      });
    let permission = await Notifications.getPermissionsAsync();
    if (!permission.granted && ask)
      permission = await Notifications.requestPermissionsAsync();
    if (!permission.granted) return false;
  }
  const stale = [];
  for (const r of await Notifications.getAllScheduledNotificationsAsync()) {
    const key = r.content.data?.calendarReminder;
    if (!key) continue;
    if (!wanted.delete(key)) stale.push(r.identifier);
  }
  for (const id of stale)
    await Notifications.cancelScheduledNotificationAsync(id);
  for (const [key, { content, trigger }] of wanted) {
    await Notifications.scheduleNotificationAsync({
      content: { ...content, data: { calendarReminder: key } },
      trigger,
    });
  }
  return true;
}
