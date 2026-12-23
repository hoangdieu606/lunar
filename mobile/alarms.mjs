const channelId = "lich-viet";

// The caller supplies the Expo module so the same permission and scheduling
// paths can be exercised with a simulated Android or iOS device.
export async function schedule(
  { daily, events, ask, dailyTime = "07:00" },
  Notifications,
  platform,
) {
  const android = platform.OS === "android";
  const channel = android ? { channelId } : {};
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
        ...channel,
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
        ...channel,
      },
    });
  }
  let stage = "channel";
  const added = [];
  try {
    if (wanted.size) {
      let settings;
      if (android && platform.Version >= 26) {
        settings = await Notifications.setNotificationChannelAsync(channelId, {
          name: "Lịch Việt",
          importance: Notifications.AndroidImportance.DEFAULT,
        });
        if (!settings) return { ok: false, reason: "channel" };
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
      if (settings?.importance === Notifications.AndroidImportance.NONE)
        return { ok: false, reason: "muted" };
    }
    stage = "read";
    const stale = [];
    for (const r of await Notifications.getAllScheduledNotificationsAsync()) {
      const key = r.content.data?.calendarReminder;
      if (key && !wanted.delete(key)) stale.push(r.identifier);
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
          trigger,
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
