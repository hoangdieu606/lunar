const channelId = "lich-viet";

// Expo chooses its own default channel when a DATE trigger omits channelId.
// Its SDK 58 identifier is only used to check whether the user muted it.
const expoDefaultId = "expo_notifications_fallback_notification_channel";
const unavailable = (error) =>
  ["ERR_UNEXPECTED", "ERR_UNAVAILABLE"].includes(error?.code);

async function androidChannel(Notifications) {
  async function read(id) {
    try {
      return await Notifications.getNotificationChannelAsync(id);
    } catch (error) {
      if (!unavailable(error)) throw error;
    }
  }
  let settings = await read(channelId);
  if (!settings) {
    try {
      settings = await Notifications.setNotificationChannelAsync(channelId, {
        name: "Lịch Việt",
        importance: Notifications.AndroidImportance.DEFAULT,
      });
    } catch (error) {
      if (!unavailable(error)) throw error;
    }
    // The native channel can exist even if Expo failed to return its settings.
    settings ??= await read(channelId);
  }
  if (settings) return { id: channelId, settings };
  return { settings: await read(expoDefaultId) };
}

// The caller supplies the Expo module so the same permission and scheduling
// paths can be exercised with a simulated Android or iOS device.
export async function schedule({ events, ask }, Notifications, platform) {
  const android = platform.OS === "android";
  const wanted = new Map();
  for (const { date, title } of events) {
    const at = new Date(date + "T07:00:00");
    if (!(at.getTime() > Date.now())) continue;
    wanted.set(date + "-" + title, {
      content: { title: "Lịch Việt · Ngày mai", body: title, sound: "default" },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: at,
      },
    });
  }
  let stage = "read";
  const added = [];
  try {
    const scheduled = await Notifications.getAllScheduledNotificationsAsync();
    const stale = [];
    const hasEvents = wanted.size > 0;
    for (const r of scheduled) {
      const key = r.content.data?.calendarReminder;
      if (!key) continue;
      // Retire both legacy morning reminders even if event permissions are off.
      if (key === "morning" || /^morning-\d{2}:\d{2}$/.test(key)) {
        stage = "cancel";
        await Notifications.cancelScheduledNotificationAsync(r.identifier);
      } else if (!wanted.delete(key)) stale.push(r.identifier);
    }
    let channel;
    if (hasEvents) {
      if (android && platform.Version >= 26) {
        stage = "channel";
        channel = await androidChannel(Notifications);
      }
      stage = "permissions";
      let permission = await Notifications.getPermissionsAsync();
      const allowed = () =>
        permission.status === "granted" ||
        (!android &&
          permission.ios?.status ===
            Notifications.IosAuthorizationStatus.PROVISIONAL);
      if (
        !allowed() &&
        ask &&
        permission.canAskAgain !== false &&
        (!android || platform.Version >= 33)
      ) {
        permission = await Notifications.requestPermissionsAsync();
      }
      if (!allowed()) return { ok: false, reason: "blocked" };
      if (
        channel &&
        channel.settings?.importance === Notifications.AndroidImportance.NONE
      )
        return { ok: false, reason: channel.id ? "muted" : "default-muted" };
    }
    // On Android, keep old alarms until all replacements have been scheduled.
    // On iOS, free slots first to stay below the limit on pending notifications.
    async function cancelStale() {
      stage = "cancel";
      for (const id of stale)
        await Notifications.cancelScheduledNotificationAsync(id);
    }
    if (!android) await cancelStale();
    stage = "schedule";
    for (const [key, { content, trigger }] of wanted) {
      added.push(
        await Notifications.scheduleNotificationAsync({
          content: { ...content, data: { calendarReminder: key } },
          trigger: channel?.id
            ? { ...trigger, channelId: channel.id }
            : trigger,
        }),
      );
    }
    if (android) await cancelStale();
    return { ok: true };
  } catch (error) {
    // A failed batch must not leave newly enabled bells running in the background.
    for (const id of added)
      await Notifications.cancelScheduledNotificationAsync(id).catch(() => {});
    const code = String(error?.code || "").match(/^[A-Z_0-9]{1,60}$/)?.[0];
    return { ok: false, reason: stage, code };
  }
}
